import * as model from './model.js';
import icons from 'url:../img/icons.svg';
import 'core-js/stable';
import 'regenerator-runtime';
// import { fround } from 'core-js/core/number';
const recipeContainer = document.querySelector('.recipe');
const message = document.querySelector('.recipe .message');
const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took long! Timeout ${s} second`));
    }, s * 1000);
  });
};
// Function Adding Spinner
const renderSpinner = function (parentEl) {
  const markup = `
  <div class = "spinner"> 
    <svg>
      <use href="${icons}#icon-loader"></use>
    </svg>
 </div>
 `;
  parentEl.insertAdjacentHTML('afterbegin', markup);
};
// Function Clearing Spinner
const clearSpinner = function () {
  const spinner = document.querySelector('.spinner');
  // if Exist => Remove it
  if (spinner) spinner.remove();
};
// ===================================
const showRecipe = async function () {
  try {
    const hash = window.location.hash.slice(1);
    // Copy The Current Hash [After (#)]
    console.log(hash);
    // NOT Exist Hash => Main Page
    if (!hash) return;
    renderSpinner(recipeContainer);
    // 1] Loading Recipe
    await model.loadRecipe(hash);
    // must [await] => To isn't Promise
    const { recipe } = model.state;
    // // Must Call The [state] by [model file]
    // ===================================================
    // 2] Rendering Recipe =>
   const markup = await model.renderRecipe(recipe);
    // IN One Line Solve the Problem
    recipeContainer.innerHTML = '';
    recipeContainer.insertAdjacentHTML('afterbegin', markup);
    message.remove();
  } catch (error) {
    alert(error); // ReferenceError: Cannot access 'data' before initialization
  } finally {
    clearSpinner();
  }
};
['hashchange', 'load'].forEach(ev => window.addEventListener(ev, showRecipe));
