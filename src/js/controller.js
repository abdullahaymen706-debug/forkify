import * as model from './model.js';
import 'core-js/stable';
import 'regenerator-runtime';
import recipeView from './views/recipeView.js';
const recipeContainer = document.querySelector('.recipe');
const message = document.querySelector('.recipe .message');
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
    message.remove();
  } catch (error) {
    alert(error); // ReferenceError: Cannot access 'data' before initialization
  }
};
const init = function () {
  recipeView.addHandlerRender(controlRecipes);
  // Pass Subscriber as [Argument]
};
init();
