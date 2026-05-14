export default class MealsAPI {
  constructor(blockId) {
    this.block = document.getElementById(blockId);
    this.refreshBtn = this.block?.querySelector('[data-meals-refresh]');
    this.list = this.block?.querySelector('[data-meals-list]');
    this.baseUrl = import.meta.env.BASE_URL;
    this.fallbackMeals = [
      {
        strMeal: 'Хачапури по-аджарски',
        strMealThumb: `${this.baseUrl}images/fallback/khachapuri.svg`,
        strArea: 'Georgian',
      },
      {
        strMeal: 'Хинкали с бараниной',
        strMealThumb: `${this.baseUrl}images/fallback/khinkali.svg`,
        strArea: 'Georgian',
      },
      {
        strMeal: 'Сациви',
        strMealThumb: `${this.baseUrl}images/fallback/satsivi.svg`,
        strArea: 'Georgian',
      },
      {
        strMeal: 'Блюдо из API',
        strMealThumb: `${this.baseUrl}images/fallback/khachapuri.svg`,
        strArea: 'Chef',
      },
      {
        strMeal: 'Блюдо из API',
        strMealThumb: `${this.baseUrl}images/fallback/khinkali.svg`,
        strArea: 'Chef',
      },
      {
        strMeal: 'Блюдо из API',
        strMealThumb: `${this.baseUrl}images/fallback/satsivi.svg`,
        strArea: 'Chef',
      },
    ];
    this.fallbackThumbs = [
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80',
    ];

    if (this.block && this.refreshBtn && this.list) {
      this._init();
    }
  }

  _init() {
    this.refreshBtn.addEventListener('click', () => this.loadMeals());
    this.loadMeals();
  }

  async _fetchRandomMeals(count = 6) {
    const url = 'https://www.themealdb.com/api/json/v1/1/random.php';
    const requests = Array.from({ length: count }, () => fetch(url));
    const responses = await Promise.all(requests);

    if (responses.some((response) => !response.ok)) {
      throw new Error('TheMealDB вернул неуспешный статус');
    }

    const dataArray = await Promise.all(responses.map((response) => response.json()));
    return dataArray.map((data) => data.meals[0]);
  }

  async loadMeals() {
    this.list.classList.add('is-loading');

    try {
      const meals = await this._fetchRandomMeals(6);
      this._render(meals);
    } catch (err) {
      console.warn('[MealsAPI]', err);
      this._render(this.fallbackMeals);
    } finally {
      this.list.classList.remove('is-loading');
    }
  }

  _render(meals) {
    this.list.innerHTML = meals
      .map(
        (meal, index) => `
          <article class="meal-card">
            <img
              class="meal-card__image"
              src="${this._escape(this.fallbackThumbs[index % this.fallbackThumbs.length] || meal.strMealThumb)}"
              alt="${this._escape(meal.strMeal)}"
              loading="eager"
            />
            <div class="meal-card__body">
              <p class="meal-card__label">${this._escape(meal.strArea || 'Chef')}</p>
              <h3 class="meal-card__title">${this._escape(meal.strMeal)}</h3>
            </div>
          </article>
        `,
      )
      .join('');
  }

  _escape(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }
}
