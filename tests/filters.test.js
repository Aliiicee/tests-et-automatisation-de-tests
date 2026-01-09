// Basic smoke test for filters.js
describe('filters', () => {
  let filters;
  beforeAll(() => {
    jest.useFakeTimers();
    global.window = global.window || {};
    global.window.TaskManagerStorage = {
      getSettings: jest.fn(() => ({})),
      saveSettings: jest.fn()
    };
    filters = require('../js/filters');
  });
  test('module should be defined', () => {
    expect(filters).toBeDefined();
  });
  it('should call setSearchFilter on input', () => {
    document.body.innerHTML = `
      <input id="searchInput" />
    `;
    window.taskManager = { setSearchFilter: jest.fn() };
    filters = require('../js/filters');
    const input = document.getElementById('searchInput');
    input.value = 'abc';
    input.dispatchEvent(new window.Event('input', { bubbles: true }));
    // Debounce, so we need to advance timers
    jest.runAllTimers && jest.runAllTimers();
    expect(window.taskManager.setSearchFilter).toHaveBeenCalled();
  });

  it('should call setCategoryFilters on category filter change', () => {
    document.body.innerHTML = `
      <input type="checkbox" class="category-filter" value="cat1" checked />
    `;
    window.taskManager = { setCategoryFilters: jest.fn() };
    filters = require('../js/filters');
    const checkbox = document.querySelector('.category-filter');
    checkbox.dispatchEvent(new window.Event('change', { bubbles: true }));
    expect(window.taskManager.setCategoryFilters).toHaveBeenCalled();
  });

  it('should call setPriorityFilters on priority filter change', () => {
    document.body.innerHTML = `
      <input type="checkbox" class="priority-filter" value="high" checked />
    `;
    window.taskManager = { setPriorityFilters: jest.fn() };
    filters = require('../js/filters');
    const checkbox = document.querySelector('.priority-filter');
    checkbox.dispatchEvent(new window.Event('change', { bubbles: true }));
    expect(window.taskManager.setPriorityFilters).toHaveBeenCalled();
  });

  it('should call setStatusFilters on status filter change', () => {
    document.body.innerHTML = `
      <input type="checkbox" class="status-filter" value="pending" checked />
    `;
    window.taskManager = { setStatusFilters: jest.fn() };
    filters = require('../js/filters');
    const checkbox = document.querySelector('.status-filter');
    checkbox.dispatchEvent(new window.Event('change', { bubbles: true }));
    expect(window.taskManager.setStatusFilters).toHaveBeenCalled();
  });

  it('should call clearFilters on clearFiltersBtn click', () => {
    document.body.innerHTML = `
      <button id="clearFilters"></button>
    `;
    window.taskManager = { clearFilters: jest.fn() };
    filters = require('../js/filters');
    const btn = document.getElementById('clearFilters');
    btn.click();
    expect(window.taskManager.clearFilters).toHaveBeenCalled();
  });
});
