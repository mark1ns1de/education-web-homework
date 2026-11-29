const apiUrl = 'https://uselessfacts.jsph.pl/api/v2/facts/random?language=en';
const fact = document.querySelector('#fact');
const button = document.querySelector('#get-fact');

async function getFact() {
  button.disabled = true;
  fact.removeAttribute('lang');
  fact.classList.remove('error');
  fact.textContent = 'Завантаження...';

  try {
    const response = await fetch(apiUrl, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (typeof data?.text !== 'string' || !data.text.trim()) {
      throw new Error('API не повернув текст факту.');
    }

    fact.lang = 'en';
    fact.textContent = data.text;
  } catch {
    fact.classList.add('error');
    fact.textContent = 'Не вдалося отримати факт. Спробуйте ще раз за хвилину.';
  } finally {
    button.disabled = false;
  }
}

button.addEventListener('click', getFact);
