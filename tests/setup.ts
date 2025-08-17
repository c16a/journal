import { beforeEach } from 'vitest'

beforeEach(() => {
  // Clear any existing DOM content before each test
  document.body.innerHTML = ''
  document.head.innerHTML = ''
  
  // Clear any global calendar/editor instances
  if (typeof window !== 'undefined') {
    delete (window as any).calendar
    delete (window as any).journalEditor
  }
  
  // Reset localStorage
  localStorage.clear()
})