
export function filterByCity(users, city) {
  if (!city || !city.trim()) return [...users];
  const target = city.trim().toLowerCase();
  return users.filter(
    (user) => user.address?.city?.toLowerCase() === target
  );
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
