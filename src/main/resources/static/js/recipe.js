const recipeForm = document.getElementById("recipe-form");
const recipeResult = document.getElementById("recipe-result");

recipeForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const ingredients = document.getElementById("ingredients").value.trim();
  const cuisine = document.getElementById("cuisine").value.trim() || "any";
  const dietary = document.getElementById("dietary").value.trim() || "none";

  if (!ingredients) return;

  // Disable button and show loading
  const btn = recipeForm.querySelector("button");
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Generating...';

  recipeResult.classList.remove("visible");
  recipeResult.textContent = "";

  try {
    const url =
      "/Recipe?Ingredients=" +
      encodeURIComponent(ingredients) +
      "&cuisine=" +
      encodeURIComponent(cuisine) +
      "&dietaryrestrictions=" +
      encodeURIComponent(dietary);

    const response = await fetch(url);

    if (!response.ok) {
      recipeResult.textContent = "⚠️ Something went wrong. Please try again.";
      recipeResult.classList.add("visible");
      return;
    }

    const text = await response.text();
    recipeResult.textContent = text;
    recipeResult.classList.add("visible");
  } catch (error) {
    recipeResult.textContent = "⚠️ Could not reach the server. Is it running?";
    recipeResult.classList.add("visible");
  } finally {
    btn.disabled = false;
    btn.textContent = "Generate Recipe";
  }
});
