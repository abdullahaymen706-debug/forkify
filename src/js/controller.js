import * as model from './model.js';
import 'core-js/stable';
import 'regenerator-runtime';
import recipeView from './views/recipeView.js';
import searchView from './views/searchView.js';
// [searchView] this is Object From the Class
const numberResults = document.querySelector('.numberResults');
// ===================================
const controlRecipes = async function () {
  try {
    const hash = window.location.hash.slice(1);
    // // Copy The Current Hash [After (#)]
    // console.log(hash);
    // NOT Exist Hash => Main Page
    if (!hash) return;
    // Calling Function (renderSpinner)
    recipeView.renderSpinner();
    // 1] Loading Recipe
    await model.loadRecipe(hash);
    // 1- must [await] => To isn't Promise
    // 2- must Call The [state] by [model file]
    // ===================================================
    // 2] Rendering Recipe =>
    recipeView.render(model.state.recipe);
  } catch (error) {
    recipeView.renderError(`We couldn't find recipe, Please try another one!`);
  }
};
// Search
const controlSearchResults = async function () {
  try {
    // 1) Get Search Query
    const query = searchView.getQuery();
    if (!query) return;
    // 2) Loading Search Results
    await model.loadSearchResults(query);

    // 3) Render Results

    // 4) Appear Number of Results
    numberResults.style.display = 'none';
    if (model.state.search.results.length > 0) {
      numberResults.style.display = 'block';
      const numResults = model.state.search.results.length;
      numberResults.textContent = `${numResults} Results`;
    }
  } catch (err) {
    console.error(err);
    throw err;
  }
};

const init = function () {
  recipeView.addHandlerRender(controlRecipes);
  // Pass Subscriber as [Argument]
  searchView.addHandlerSearch(controlSearchResults);
  // Pass controlSearching as [Argument]
};
init();
