// Фільтр за одним або кількома містами.
// Порожній вибір (порожній масив / порожній рядок) = усі міста.
export function filterByCity(users, cities) {
  const list = (Array.isArray(cities) ? cities : [cities])
    .filter((c) => typeof c === 'string' && c.trim())
    .map((c) => c.trim().toLowerCase());

  if (list.length === 0) return [...users];

  const targets = new Set(list);
  return users.filter((user) => {
    const city = user.address?.city?.toLowerCase();
    return city !== undefined && targets.has(city);
  });
}

export function sortByName(users, direction = 'asc') {
  const sorted = [...users].sort((a, b) =>
    a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })
  );
  return direction === 'desc' ? sorted.reverse() : sorted;
}

export function simplifyUsers(users) {
  return users.map(({ id, name, username, email, address, company }) => ({
    id,
    name,
    username,
    email,
    city: address?.city ?? '—',
    company: company?.name ?? '—',
  }));
}

export function getUniqueCities(users) {
  const cities = users.map((u) => u.address?.city).filter(Boolean);
  return [...new Set(cities)].sort((a, b) => a.localeCompare(b));
}

export function formatUser(user) {
  return `${user.name} (@${user.username}) — ${user.email}, ${user.city}`;
}
