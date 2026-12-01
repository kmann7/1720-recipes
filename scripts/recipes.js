const recipeLinks = document.querySelector('#recipe-links');
const destination = document.querySelector('#recipe');

// Get the recipe data.
async function getRecipes() {
    try {
        const response = await fetch('data/recipes.json');
        buildNavigation(await response.json());
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

// Build a navigation button for each recipe.
function buildNavigation(recipes) {
    recipes.forEach(recipe => {
        const recipeItem = document.createElement('li');
        recipeItem.innerHTML = `<button type="button">${recipe.title}</button>`;

        recipeItem.querySelector('button').addEventListener('click', () => {
            showRecipe(recipe);
            updateSubNav(recipeItem);

            document.querySelector('#navbar').classList.remove('show');
            document.querySelector('#hamburger').classList.remove('show');
        });

        recipeLinks.appendChild(recipeItem);
    });

    // Automatically display the first recipe.
    showRecipe(recipes[0]);
    updateSubNav(recipeLinks.querySelector('li'));
}

// Update the selected navigation item.
function updateSubNav(selectedItem) {
    const allItems = document.querySelectorAll('#recipe-links li');

    allItems.forEach((item) => (item.className = ''));

    selectedItem.className = 'active';
}

// Display one recipe at a time.
function showRecipe(recipe) {
    document.querySelector('#recipe-title').innerText = recipe.title;

    destination.innerHTML = `
        <div class="recipe">
            <img src="${recipe.image}" alt="${recipe.title}" width="500" height="500">
            <div>
                <h2>Ingredients</h2>
                <ul id="ingredients"></ul>
                <h2>Directions</h2>
                <ol id="directions"></ol>
            </div>
        </div>
    `;

    const ingredients = document.querySelector('#ingredients');
    const directions = document.querySelector('#directions');

    recipe.ingredients.forEach(ingredient => {
        const item = document.createElement('li');
        item.innerText = ingredient;
        ingredients.appendChild(item);
    });

    recipe.directions.forEach(direction => {
        const item = document.createElement('li');
        item.innerText = direction;
        directions.appendChild(item);
    });
}

getRecipes();