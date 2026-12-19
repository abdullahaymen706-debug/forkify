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
