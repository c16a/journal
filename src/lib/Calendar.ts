import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  addDays, 
  addMonths, 
  subMonths, 
  isSameMonth, 
  isAfter
} from 'date-fns';
import { JournalStorage } from './storage.ts';
import { i18n } from './i18n.ts';

export class Calendar {
  public currentDate: Date;
  public selectedDate: string;

  constructor() {
    this.currentDate = new Date();
    this.selectedDate = format(new Date(), 'yyyy-MM-dd');
  }

  init() {
    this.render();
    this.attachEventListeners();
    this.loadEntriesForDate(this.selectedDate);
    
    // Listen for language changes
    i18n.onChange(() => {
      this.render();
      this.loadEntriesForDate(this.selectedDate);
    });
  }

  attachEventListeners() {
    const prevBtn = document.getElementById('prev-month');
    const nextBtn = document.getElementById('next-month');
    const newEntryBtn = document.getElementById('new-entry-btn');

    prevBtn?.addEventListener('click', () => {
      this.currentDate = subMonths(this.currentDate, 1);
      this.render();
    });

    nextBtn?.addEventListener('click', () => {
      this.currentDate = addMonths(this.currentDate, 1);
      this.render();
    });

    newEntryBtn?.addEventListener('click', () => {
      this.createNewEntry();
    });
  }


  render() {
    this.renderHeader();
    this.renderDayHeaders();
    this.renderCalendar();
    this.updateUIText();
  }

  renderDayHeaders() {
    const dayNames = i18n.t().calendar.dayNames;
    dayNames.forEach((dayName, index) => {
      const dayHeader = document.getElementById(`day-${index}`);
      if (dayHeader) {
        dayHeader.textContent = dayName;
      }
    });
  }

  updateUIText() {
    const newEntryBtn = document.getElementById('new-entry-btn');
    if (newEntryBtn) {
      newEntryBtn.textContent = i18n.t().calendar.newEntry;
    }
  }

  renderHeader() {
    const headerElement = document.getElementById('current-month');
    if (headerElement) {
      headerElement.textContent = format(this.currentDate, i18n.t().dateFormat.monthYear, {
        locale: i18n.getDateLocale()
      });
    }
  }

  renderCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    if (!calendarGrid) return;
    
    // Remove existing day elements (keep headers)
    const dayElements = calendarGrid.querySelectorAll('.calendar-day');
    dayElements.forEach(el => el.remove());

    const monthStart = startOfMonth(this.currentDate);
    const monthEnd = endOfMonth(this.currentDate);
    const calendarStart = startOfWeek(monthStart);
    const calendarEnd = endOfWeek(monthEnd);

    const datesWithEntries = JournalStorage.getDatesWithEntries();

    let current = calendarStart;
    while (!isAfter(current, calendarEnd)) {
      const currentDateStr = format(current, 'yyyy-MM-dd');
      
      const dayElement = document.createElement('div');
      dayElement.className = 'calendar-day';
      dayElement.textContent = format(current, 'd');
      dayElement.dataset.date = currentDateStr;

      if (!isSameMonth(current, this.currentDate)) {
        dayElement.classList.add('other-month');
      }

      if (currentDateStr === this.selectedDate) {
        dayElement.classList.add('selected');
      }

      if (datesWithEntries.has(currentDateStr)) {
        dayElement.classList.add('has-entries');
      }

      dayElement.addEventListener('click', () => {
        this.selectDate(currentDateStr);
      });

      calendarGrid.appendChild(dayElement);
      current = addDays(current, 1);
    }
  }

  selectDate(date: string) {
    this.selectedDate = date;
    this.render();
    this.loadEntriesForDate(date);
    
    // Dispatch custom event for date selection
    window.dispatchEvent(new CustomEvent('dateSelected', { 
      detail: { date } 
    }));
  }

  loadEntriesForDate(date: string) {
    const entries = JournalStorage.getEntriesForDate(date);
    const entriesList = document.getElementById('entries-list');
    const dateTitle = document.getElementById('selected-date-title');
    
    if (!entriesList || !dateTitle) return;
    
    // Parse date string as local date to avoid timezone issues
    const [year, month, day] = date.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    const formattedDate = format(dateObj, i18n.t().dateFormat.fullDate, {
      locale: i18n.getDateLocale()
    });
    dateTitle.textContent = `${formattedDate} (${entries.length})`;

    entriesList.innerHTML = '';
    
    if (entries.length === 0) {
      // Show empty state message
      const emptyMessage = document.createElement('div');
      emptyMessage.className = 'empty-message';
      emptyMessage.style.cssText = `
        display: block;
        text-align: center;
        color: #6c757d;
        font-style: italic;
        padding: 20px 0;
      `;
      emptyMessage.textContent = i18n.t().calendar.noEntries;
      entriesList.appendChild(emptyMessage);
    } else {
      entries.forEach(entry => {
        const entryElement = document.createElement('div');
        entryElement.className = 'entry-item';
        entryElement.dataset.entryId = entry.id;
        
        entryElement.innerHTML = `
          <div class="entry-time">${format(new Date(entry.timestamp), i18n.t().dateFormat.time, {
            locale: i18n.getDateLocale()
          })}</div>
          <div class="entry-title">${entry.title || i18n.t().editor.untitledEntry}</div>
        `;

        entryElement.addEventListener('click', () => {
          this.selectEntry(entry.id);
        });

        entriesList.appendChild(entryElement);
      });
    }
  }

  selectEntry(entryId: string) {
    // Remove active class from all entries
    document.querySelectorAll('.entry-item').forEach(item => {
      item.classList.remove('active');
    });
    
    // Add active class to selected entry
    const selectedEntry = document.querySelector(`[data-entry-id="${entryId}"]`);
    if (selectedEntry) {
      selectedEntry.classList.add('active');
    }

    // Dispatch custom event for entry selection
    window.dispatchEvent(new CustomEvent('entrySelected', { 
      detail: { entryId } 
    }));
  }

  createNewEntry() {
    // Dispatch custom event for new entry creation
    window.dispatchEvent(new CustomEvent('createNewEntry', { 
      detail: { date: this.selectedDate } 
    }));
  }

  refresh() {
    this.render();
    this.loadEntriesForDate(this.selectedDate);
  }

  // Helper methods for testing
  getCurrentMonthDays(): number[] {
    const days: number[] = [];
    const calendarGrid = document.getElementById('calendar-grid');
    if (!calendarGrid) return days;

    calendarGrid.querySelectorAll('.calendar-day').forEach(el => {
      const dayElement = el as HTMLElement;
      if (!dayElement.classList.contains('other-month')) {
        days.push(parseInt(dayElement.textContent || '0'));
      }
    });
    return days;
  }

  getOtherMonthDays(): number[] {
    const days: number[] = [];
    const calendarGrid = document.getElementById('calendar-grid');
    if (!calendarGrid) return days;

    calendarGrid.querySelectorAll('.calendar-day.other-month').forEach(el => {
      const dayElement = el as HTMLElement;
      days.push(parseInt(dayElement.textContent || '0'));
    });
    return days;
  }

  getDayElement(date: string): HTMLElement | null {
    return document.querySelector(`[data-date="${date}"]`);
  }
}