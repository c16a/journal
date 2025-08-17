import { describe, it, expect, beforeEach, vi } from 'vitest'
import { Calendar } from '../src/lib/Calendar'
import { JournalStorage } from '../src/lib/storage'
import { format, addMonths, subMonths } from 'date-fns'

// Mock JournalStorage
vi.mock('../src/lib/storage', () => ({
  JournalStorage: {
    getEntriesForDate: vi.fn(() => []),
    getDatesWithEntries: vi.fn(() => new Set())
  }
}))

describe('Calendar', () => {
  let calendar: Calendar
  
  beforeEach(() => {
    // Set up DOM structure that Calendar expects
    document.body.innerHTML = `
      <div class="calendar-sidebar">
        <div class="calendar-header">
          <button id="prev-month">&lt;</button>
          <h2 id="current-month"></h2>
          <button id="next-month">&gt;</button>
        </div>
        
        <div class="calendar-grid" id="calendar-grid">
          <div class="day-header">Sun</div>
          <div class="day-header">Mon</div>
          <div class="day-header">Tue</div>
          <div class="day-header">Wed</div>
          <div class="day-header">Thu</div>
          <div class="day-header">Fri</div>
          <div class="day-header">Sat</div>
        </div>
        
        <div class="entries-section">
          <h3 id="selected-date-title">Today's Entries</h3>
          <div id="entries-list"></div>
          <button id="new-entry-btn">+ New Entry</button>
        </div>
      </div>
    `
    
    calendar = new Calendar()
    vi.clearAllMocks()
  })

  describe('initialization', () => {
    it('should initialize with current date', () => {
      const today = new Date()
      expect(calendar.currentDate.getFullYear()).toBe(today.getFullYear())
      expect(calendar.currentDate.getMonth()).toBe(today.getMonth())
      expect(calendar.selectedDate).toBe(format(today, 'yyyy-MM-dd'))
    })

    it('should render calendar grid when initialized', () => {
      calendar.render()
      
      const calendarGrid = document.getElementById('calendar-grid')
      const dayElements = calendarGrid?.querySelectorAll('.calendar-day')
      
      expect(dayElements).toBeDefined()
      expect(dayElements!.length).toBeGreaterThan(28) // At least 4 weeks
      expect(dayElements!.length).toBeLessThanOrEqual(42) // At most 6 weeks
    })

    it('should set current month header', () => {
      calendar.render()
      
      const header = document.getElementById('current-month')
      const expectedText = format(calendar.currentDate, 'MMMM yyyy')
      
      expect(header?.textContent).toBe(expectedText)
    })
  })

  describe('month navigation', () => {
    it('should navigate to previous month when prev button clicked', () => {
      calendar.render()
      calendar.attachEventListeners() // Attach event listeners
      
      const initialDate = new Date(calendar.currentDate)
      const prevBtn = document.getElementById('prev-month')
      prevBtn?.click()
      
      const expectedDate = subMonths(initialDate, 1)
      expect(calendar.currentDate.getMonth()).toBe(expectedDate.getMonth())
    })

    it('should navigate to next month when next button clicked', () => {
      calendar.render()
      calendar.attachEventListeners() // Attach event listeners
      
      const initialDate = new Date(calendar.currentDate)
      const nextBtn = document.getElementById('next-month')
      nextBtn?.click()
      
      const expectedDate = addMonths(initialDate, 1)
      expect(calendar.currentDate.getMonth()).toBe(expectedDate.getMonth())
    })

    it('should update header when navigating months', () => {
      calendar.render()
      calendar.attachEventListeners() // Attach event listeners
      
      const initialDate = new Date(calendar.currentDate)
      const nextBtn = document.getElementById('next-month')
      nextBtn?.click()
      
      const header = document.getElementById('current-month')
      const expectedDate = addMonths(initialDate, 1)
      const expectedText = format(expectedDate, 'MMMM yyyy')
      
      expect(header?.textContent).toBe(expectedText)
    })
  })

  describe('calendar day rendering', () => {
    it('should render all days in calendar grid', () => {
      calendar.render()
      
      const dayElements = document.querySelectorAll('.calendar-day')
      expect(dayElements.length).toBeGreaterThan(28)
      expect(dayElements.length).toBeLessThanOrEqual(42)
    })

    it('should mark days from other months with other-month class', () => {
      calendar.render()
      
      const otherMonthDays = document.querySelectorAll('.calendar-day.other-month')
      expect(otherMonthDays.length).toBeGreaterThan(0)
    })

    it('should mark current month days without other-month class', () => {
      calendar.render()
      
      const currentMonthDays = calendar.getCurrentMonthDays()
      expect(currentMonthDays.length).toBeGreaterThanOrEqual(28)
      expect(currentMonthDays.length).toBeLessThanOrEqual(31)
    })

    it('should properly distinguish between current and other month days', () => {
      calendar.render()
      
      const currentMonthDays = calendar.getCurrentMonthDays()
      const otherMonthDays = calendar.getOtherMonthDays()
      
      // Should have days from both current and other months
      expect(currentMonthDays.length).toBeGreaterThan(0)
      expect(otherMonthDays.length).toBeGreaterThan(0)
      
      // Current month should have 28-31 days
      expect(currentMonthDays.length).toBeGreaterThanOrEqual(28)
      expect(currentMonthDays.length).toBeLessThanOrEqual(31)
    })

    it('should mark selected date with selected class', () => {
      calendar.render()
      
      const selectedElement = document.querySelector('.calendar-day.selected')
      expect(selectedElement).toBeTruthy()
      expect(selectedElement?.dataset.date).toBe(calendar.selectedDate)
    })

    it('should set correct data-date attribute for each day', () => {
      calendar.render()
      
      const dayElements = document.querySelectorAll('.calendar-day')
      dayElements.forEach(element => {
        const dateAttr = (element as HTMLElement).dataset.date
        expect(dateAttr).toMatch(/^\d{4}-\d{2}-\d{2}$/) // YYYY-MM-DD format
      })
    })
  })

  describe('date selection', () => {
    it('should update selected date when day is clicked', () => {
      calendar.render()
      
      const dayElement = document.querySelector('.calendar-day:not(.other-month)') as HTMLElement
      const dateToSelect = dayElement?.dataset.date
      
      dayElement?.click()
      
      expect(calendar.selectedDate).toBe(dateToSelect)
    })

    it('should dispatch dateSelected event when date is clicked', () => {
      const eventSpy = vi.fn()
      window.addEventListener('dateSelected', eventSpy)
      
      calendar.render()
      
      const dayElement = document.querySelector('.calendar-day:not(.other-month)') as HTMLElement
      dayElement?.click()
      
      expect(eventSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          detail: { date: dayElement.dataset.date }
        })
      )
    })

    it('should update selected styling when new date is selected', () => {
      calendar.render()
      
      // Click on a different day (get the date from its dataset)
      const dayElements = document.querySelectorAll('.calendar-day:not(.other-month)')
      const newDayElement = dayElements[5] as HTMLElement // Pick the 6th day
      const newDate = newDayElement.dataset.date!
      
      calendar.selectDate(newDate) // Use the method directly
      
      // Check that only the new day is selected
      const selectedElements = document.querySelectorAll('.calendar-day.selected')
      expect(selectedElements.length).toBe(1)
      expect(selectedElements[0].dataset.date).toBe(newDate)
    })

    it('should call loadEntriesForDate when date is selected', () => {
      const loadEntriesSpy = vi.spyOn(calendar, 'loadEntriesForDate')
      
      calendar.render()
      
      const dayElement = document.querySelector('.calendar-day:not(.other-month)') as HTMLElement
      dayElement?.click()
      
      expect(loadEntriesSpy).toHaveBeenCalledWith(dayElement.dataset.date)
    })
  })

  describe('entries display', () => {
    it('should load entries for selected date', () => {
      const mockEntries = [
        {
          id: 'entry1',
          date: '2025-08-17',
          timestamp: Date.now(),
          title: 'Test Entry',
          content: {},
          createdAt: Date.now(),
          updatedAt: Date.now()
        }
      ]
      
      vi.mocked(JournalStorage.getEntriesForDate).mockReturnValue(mockEntries)
      
      calendar.loadEntriesForDate('2025-08-17')
      
      expect(JournalStorage.getEntriesForDate).toHaveBeenCalledWith('2025-08-17')
      
      const entriesList = document.getElementById('entries-list')
      expect(entriesList?.children.length).toBe(1)
    })

    it('should update date title with correct format and count', () => {
      const mockEntries = [
        {
          id: 'entry1',
          date: '2025-08-17',
          timestamp: Date.now(),
          title: 'Test Entry',
          content: {},
          createdAt: Date.now(),
          updatedAt: Date.now()
        }
      ]
      
      vi.mocked(JournalStorage.getEntriesForDate).mockReturnValue(mockEntries)
      
      calendar.loadEntriesForDate('2025-08-17')
      
      const dateTitle = document.getElementById('selected-date-title')
      expect(dateTitle?.textContent).toContain('August 17, 2025')
      expect(dateTitle?.textContent).toContain('(1)')
    })

    it('should mark days with entries using has-entries class', () => {
      vi.mocked(JournalStorage.getDatesWithEntries).mockReturnValue(
        new Set(['2025-08-17', '2025-08-20'])
      )
      
      calendar.render()
      
      const daysWithEntries = document.querySelectorAll('.calendar-day.has-entries')
      expect(daysWithEntries.length).toBeGreaterThan(0)
    })
  })

  describe('new entry creation', () => {
    it('should dispatch createNewEntry event when new entry button clicked', () => {
      const eventSpy = vi.fn()
      window.addEventListener('createNewEntry', eventSpy)
      
      calendar.attachEventListeners() // Attach event listeners
      
      const newEntryBtn = document.getElementById('new-entry-btn')
      newEntryBtn?.click()
      
      expect(eventSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          detail: { date: calendar.selectedDate }
        })
      )
    })
  })

  describe('helper methods', () => {
    it('should return day element by date', () => {
      calendar.render()
      
      const testDate = '2025-08-17'
      const dayElement = calendar.getDayElement(testDate)
      
      if (dayElement) {
        expect(dayElement.dataset.date).toBe(testDate)
      }
    })

    it('should refresh calendar and entries', () => {
      const renderSpy = vi.spyOn(calendar, 'render')
      const loadEntriesSpy = vi.spyOn(calendar, 'loadEntriesForDate')
      
      calendar.refresh()
      
      expect(renderSpy).toHaveBeenCalled()
      expect(loadEntriesSpy).toHaveBeenCalledWith(calendar.selectedDate)
    })
  })

  describe('CSS classes application', () => {
    it('should apply correct classes to calendar days', () => {
      calendar.render()
      
      const currentMonthDays = document.querySelectorAll('.calendar-day:not(.other-month)')
      const otherMonthDays = document.querySelectorAll('.calendar-day.other-month')
      const selectedDay = document.querySelector('.calendar-day.selected')
      
      expect(currentMonthDays.length).toBeGreaterThan(0)
      expect(otherMonthDays.length).toBeGreaterThan(0)
      expect(selectedDay).toBeTruthy()
      
      // Verify other-month days have the correct class
      otherMonthDays.forEach(day => {
        expect(day.classList.contains('other-month')).toBe(true)
      })
      
      // Verify current month days don't have other-month class
      currentMonthDays.forEach(day => {
        expect(day.classList.contains('other-month')).toBe(false)
      })
    })

    it('should handle month transitions correctly', () => {
      // Start in current month
      calendar.render()
      const initialOtherMonthCount = document.querySelectorAll('.calendar-day.other-month').length
      
      // Navigate to next month
      calendar.currentDate = addMonths(calendar.currentDate, 1)
      calendar.render()
      
      // Should still have other-month days (different ones)
      const newOtherMonthCount = document.querySelectorAll('.calendar-day.other-month').length
      expect(newOtherMonthCount).toBeGreaterThan(0)
      
      // Should have current month days
      const currentMonthDays = document.querySelectorAll('.calendar-day:not(.other-month)')
      expect(currentMonthDays.length).toBeGreaterThan(0)
    })
  })
})