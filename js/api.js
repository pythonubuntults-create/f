/* js/api.js — rollStep: исход шага. СЕЙЧАС на клиенте, потом заменить на запрос к серверу */
// ЗАМЕНИТЬ НА СЕРВЕР: тут должен быть fetch('/api/step'), исход решает бэкенд
async function rollStep(step){if(practice&&step<2)return true;return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296<P[step]}
