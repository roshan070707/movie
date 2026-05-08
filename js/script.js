const recommendationContainer = document.getElementById("recommendation");
const searchInput = document.getElementById("searchInput");

function getRecommendedMovies() {
  const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  if (watchlist.length === 0) {
    return [];
  }

  const watchedGenres = [...new Set(
    movies
      .filter(movie => watchlist.includes(movie.title))
      .map(movie => movie.genre)
  )];

  return movies.filter(movie =>
    !watchlist.includes(movie.title) && watchedGenres.includes(movie.genre)
  ).slice(0, 6);
}

function displayRecommendations() {
  if (!recommendationContainer) {
    return;
  }

  const recommended = getRecommendedMovies();

  if (recommended.length === 0) {
    recommendationContainer.innerHTML = `
      <div class="recommendation-card">
        <h3>Get personalized recommendations</h3>
        <p>Add movies to your watchlist and we will suggest more films from the same genres.</p>
      </div>
    `;
    return;
  }

  const genres = [...new Set(recommended.map(movie => movie.genre))].join(", ");

  recommendationContainer.innerHTML = `
    <div class="recommendation-card">
      <h3>Recommended for you</h3>
      <p>Because you liked ${genres} movies, try these next:</p>
      <div class="recommendation-list">
        ${recommended.map(movie =>
          `<span class="recommendation-pill">${movie.title}</span>`
        ).join("")}
      </div>
    </div>
  `;
}

function searchMovies() {
  const value = searchInput.value.toLowerCase();

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(value) ||
    movie.genre.toLowerCase().includes(value)
  );

  displayMovies(filteredMovies);
}

searchInput.addEventListener("input", searchMovies);

displayMovies(movies);
displayRecommendations();