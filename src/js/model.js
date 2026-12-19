import icons from 'url:../img/icons.svg';
export const state = {
  recipe: {},
  search: {},
  bookmarks: [],
};
export const loadRecipe = async function (hash) {
  try {
    const response = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/${hash}`,
    );
    const data = await response.json();

    if (!response.ok) throw new Error(`${data.message} (${response.status})`);
    const { recipe } = data.data;
    state.recipe = {
      publisher: recipe.publisher,
      ingredients: recipe.ingredients,
      source_url: recipe.source_url,
      image_url: recipe.image_url,
      title: recipe.title,
      servings: recipe.servings,
      cooking_time: recipe.cooking_time,
      id: recipe.id,
    };
  } catch (err) {
    alert(err);
  }
  /*
        => recipes : is Array of Objects <=
        => recipe : is Object <=
        console.log(Object.keys(recipe)); 
        // (8) ['publisher', 'ingredients', 'source_url', 'image_url', 'title', 'servings', 'cooking_time', 'id']
         */
  // const arrayTitle = recipe.map(recipe => recipe.title);
  // const arrayTime = recipe.map(recipe => recipe.cooking_time);
  // console.log(arrayTime);
  /*
        console.log(arrayTitle);
        for (let i = 0; i < arrayTitle.length; i++)
          console.log(`${i + 1} / ${arrayTitle[i]}`); */
  // Convert Type  recipe  To Object Instead of Array
  // console.log(recipe.ingredients);
};
export const renderRecipe = async function (recipe) {
  return ` 
              <figure class="recipe__fig">
                <img src="${recipe?.image_url}" alt="${recipe?.title}" class="recipe__img" />
                <h1 class="recipe__title">
                  <span>${recipe?.title}</span>
                </h1>
              </figure>

              <div class="recipe__details">
                <div class="recipe__info">
                  <svg class="recipe__info-icon">
                    <use href="${icons}-clock"></use>
                  </svg>
                  <span class="recipe__info-data recipe__info-data--minutes">${recipe?.cooking_time}</span>
                <span class="recipe__info-text">minutes</span>
                </div>
                <div class="recipe__info">
                  <svg class="recipe__info-icon">
                    <use href="${icons}-users"></use>
                  </svg>
                  <span class="recipe__info-text"><strong>${recipe?.servings}</strong></span> 
                  <span class="recipe__info-data recipe__info-data--people">&nbsp;&nbsp;servings</span>

                  <div class="recipe__info-buttons">
                    <button class="btn--tiny btn--increase-servings">
                      <svg>
                        <use href="${icons}-minus-circle"></use>
                      </svg>
                    </button>
                    <button class="btn--tiny btn--increase-servings">
                      <svg>
                        <use href="${icons}-plus-circle"></use>
                      </svg>
                    </button>
                  </div>
                </div>

                <div class="recipe__user-generated">
                  <svg>
                    <use href="${icons}-user"></use>
                  </svg>
                </div>
                <button class="btn--round">
                  <svg class="">
                    <use href="${icons}-bookmark-fill"></use>
                  </svg>
                </button>
              </div>

              <div class="recipe__ingredients">
                <h2 class="heading--2">Recipe ingredients</h2>
                <ul class="recipe__ingredient-list">
                ${recipe.ingredients
                  .map(ingredient => {
                    return `
                  <li class="recipe__ingredient">
                    <svg class="recipe__icon">
                      <use href="${icons}-check"></use>
                    </svg>
                    <div class="recipe__quantity">${ingredient.quantity ?? 3}</div>
                    <div class="recipe__description">
                      <span class="recipe__unit">${ingredient.unit}</span>
                      ${ingredient.description}
                    </div>
                  </li>

                  `;
                  })
                  .join('')} 
            </div>                  
              <div class="recipe__directions">
                <h2 class="heading--2">How to cook it</h2>
                <p class="recipe__directions-text">
                  This recipe was carefully designed and tested by
               <span class="recipe__publisher">${recipe.publisher}</span>. Please check out
                  directions at their website.
                </p>
                <a
                  class="btn--small recipe__btn"
                  href="${recipe?.source_url}"
                  target="_blank"
                >
                  <span>Directions</span>
                  <svg class="search__icon">
                    <use href="${icons}-arrow-right"></use>
                  </svg>
                </a>
              </div>
        `;
};
