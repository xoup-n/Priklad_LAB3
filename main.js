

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
const citySelect = document.getElementById('city-select');
const sortSelect = document.getElementById('sort-select');
const reloadBtn = document.getElementById('reload-btn');

let allUsers = [];

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? 'status error' : 'status';
}

function render() {
  const filtered = filterByCity(allUsers, citySelect.value);
  const sorted = sortByName(filtered, sortSelect.value);
  const result = simplifyUsers(sorted);


  console.log(
    `Місто: ${citySelect.value || 'усі'}, користувачів: ${result.length}`
  );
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
  setStatus(`Знайдено користувачів: ${result.length}`);
}

function fillCities() {
  citySelect.innerHTML = '';
  const all = new Option('Усі міста', '');
  citySelect.add(all);
  getUniqueCities(allUsers).forEach((city) => {
    citySelect.add(new Option(city, city));
  });
  citySelect.value = getUniqueCities(allUsers).includes(DEFAULT_CITY)
    ? DEFAULT_CITY
    : '';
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

citySelect.addEventListener('change', render);
sortSelect.addEventListener('change', render);
reloadBtn.addEventListener('click', init);

init();
