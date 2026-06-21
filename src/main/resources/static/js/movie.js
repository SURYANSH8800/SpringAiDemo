const movieForm = document.getElementById("movie-form");
const likesContainer = document.getElementById("likes-container");
const addLikeBtn = document.getElementById("add-like-btn");
const result = document.getElementById("recipe-result");

// Add another "liked movie" input field
addLikeBtn.addEventListener("click", function () {
  const input = document.createElement("input");
  input.type = "text";
  input.classList.add("like-input");
  input.placeholder = "e.g. Interstellar";
  likesContainer.appendChild(input);
  input.focus();
});

// Handle form submit
movieForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const genre = document.getElementById("genre").value.trim();
  if (!genre) return;

  // Collect all non-empty liked movies
  const likeInputs = document.querySelectorAll(".like-input");
  const likes = [];
  likeInputs.forEach(function (input) {
    const val = input.value.trim();
    if (val) likes.push(val);
  });

  // Build URL
  let url = "/Recommender?Genere=" + encodeURIComponent(genre);
  likes.forEach(function (movie) {
    url += "&likes=" + encodeURIComponent(movie);
  });

  // Disable button and show loading
  const btn = movieForm.querySelector("button[type='submit']");
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Finding movies...';

  result.classList.remove("visible");
  result.textContent = "";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      result.textContent = "⚠️ Something went wrong. Please try again.";
      result.classList.add("visible");
      return;
    }

    const text = await response.text();
    result.textContent = text;
    result.classList.add("visible");
  } catch (error) {
    result.textContent = "⚠️ Could not reach the server. Is it running?";
    result.classList.add("visible");
  } finally {
    btn.disabled = false;
    btn.textContent = "Get Recommendations";
  }
});
