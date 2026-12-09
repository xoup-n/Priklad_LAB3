

export const USERS_URL = 'https://jsonplaceholder.typicode.com/users';


export class ApiError extends Error {
  constructor(message, type, details = null) {
    super(message);
    this.name = 'ApiError';
    this.type = type;
    this.details = details;
  }
}


export async function fetchUsers(url = USERS_URL) {
  let response;

 
  try {
    response = await fetch(url);
  } catch (err) {
    throw new ApiError(
      'Мережева помилка: не вдалося з\'єднатися з сервером.',
      'network',
      err
    );
  }


  if (!response.ok) {
    throw new ApiError(
      `Помилка сервера: ${response.status} ${response.statusText}`,
      'http',
      response.status
    );
  }

  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    throw new ApiError(
      'Отримано невалідний JSON: не вдалося розібрати відповідь.',
      'json',
      err
    );
  }


  if (!Array.isArray(data)) {
    throw new ApiError(
      'Неочікуваний формат даних: очікувався масив користувачів.',
      'format',
      data
    );
  }

  return data;
}
