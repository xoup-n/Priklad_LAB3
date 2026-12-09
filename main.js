import { fetchUsers, ApiError } from './api.js';
import {
  filterByCity,
  sortByName,
  simplifyUsers,
  getUniqueCities,
  formatUser,
} from './utils.js';

const DEFAULT_CITY = 'Gwenborough';

const listEl = document.getElementById('user-list');
const statusEl = document.getElementById('status');
const cityOptionsEl = document.getElementById('city-options');
const sortSelect = document.getElementById('sort-select');
const reloadBtn = document.getElementById('reload-btn');
const selectAllBtn = document.getElementById('select-all-btn');
const clearBtn = document.getElementById('clear-btn');

let allUsers = [];

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? 'status error' : 'status';
}

function getCheckboxes() {
  return [...cityOptionsEl.querySelectorAll('input[type="checkbox"]')];
}

function getSelectedCities() {
  return getCheckboxes().filter((cb) => cb.checked).map((cb) => cb.value);
}

function render() {
  const selected = getSelectedCities();
  const filtered = filterByCity(allUsers, selected);
  const sorted = sortByName(filtered, sortSelect.value);
  const result = simplifyUsers(sorted);

  const cityLabel = selected.length ? selected.join(', ') : 'усі';
  console.log(`Міста: ${cityLabel}, користувачів: ${result.length}`);
  console.table(result);

  listEl.innerHTML = '';
  if (result.length === 0) {
    setStatus('Користувачів за цим фільтром не знайдено.');
    return;
  }
  result.forEach((user) => {
    const li = document.createElement('li');
    li.textContent = formatUser(user);
    listEl.appendChild(li);
  });

  const suffix = selected.length
    ? ` (міст обрано: ${selected.length})`
    : ' (місто не обрано — показано всі)';
  setStatus(`Знайдено користувачів: ${result.length}${suffix}`);
}

function fillCities() {
  cityOptionsEl.innerHTML = '';
  getUniqueCities(allUsers).forEach((city) => {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = city;
    checkbox.checked = city === DEFAULT_CITY;
    label.append(checkbox, ' ', city);
    cityOptionsEl.appendChild(label);
  });
}

async function init() {
  listEl.innerHTML = '';
  setStatus('Завантаження...');
  try {
    allUsers = await fetchUsers();
    console.log('Отримано JSON, користувачів:', allUsers.length);
    fillCities();
    render();
  } catch (err) {
    listEl.innerHTML = '';
    if (err instanceof ApiError) {
      console.error(`[${err.type}]`, err.message, err.details);
      setStatus(err.message, true);
    } else {
      console.error('Невідома помилка:', err);
      setStatus('Сталася невідома помилка: ' + err.message, true);
    }
  }
}

cityOptionsEl.addEventListener('change', render);
sortSelect.addEventListener('change', render);
reloadBtn.addEventListener('click', init);
selectAllBtn.addEventListener('click', () => {
  getCheckboxes().forEach((cb) => (cb.checked = true));
  render();
});
clearBtn.addEventListener('click', () => {
  getCheckboxes().forEach((cb) => (cb.checked = false));
  render();
});

init();
