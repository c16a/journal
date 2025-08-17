import { format, getYear, getMonth } from 'date-fns';

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD format
  timestamp: number;
  title: string;
  content: any; // Editor.js data format
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'journal_entries';

export class JournalStorage {
  static getEntries(): JournalEntry[] {
    if (typeof window === 'undefined') return [];
    
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  static saveEntry(entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>): JournalEntry {
    const entries = this.getEntries();
    const now = Date.now();
    
    const newEntry: JournalEntry = {
      ...entry,
      id: `entry_${now}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: now,
      updatedAt: now
    };
    
    entries.push(newEntry);
    entries.sort((a, b) => b.timestamp - a.timestamp); // Most recent first
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return newEntry;
  }

  static updateEntry(id: string, updates: Partial<Pick<JournalEntry, 'title' | 'content'>>): JournalEntry | null {
    const entries = this.getEntries();
    const index = entries.findIndex(entry => entry.id === id);
    
    if (index === -1) return null;
    
    entries[index] = {
      ...entries[index],
      ...updates,
      updatedAt: Date.now()
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return entries[index];
  }

  static deleteEntry(id: string): boolean {
    const entries = this.getEntries();
    const filteredEntries = entries.filter(entry => entry.id !== id);
    
    if (filteredEntries.length === entries.length) return false;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredEntries));
    return true;
  }

  static getEntriesForDate(date: string): JournalEntry[] {
    return this.getEntries().filter(entry => entry.date === date);
  }

  static getEntriesForMonth(year: number, month: number): JournalEntry[] {
    const entries = this.getEntries();
    return entries.filter(entry => {
      const entryDate = new Date(entry.date);
      return getYear(entryDate) === year && getMonth(entryDate) === month;
    });
  }

  static getDatesWithEntries(): Set<string> {
    const entries = this.getEntries();
    return new Set(entries.map(entry => entry.date));
  }
}