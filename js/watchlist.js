const watchlistContainer = document.getElementById("watchlistContainer");
const watchlistRecommendations = document.getElementById("watchlistRecommendations");

function addToWatchlist(movieTitle) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  if (!watchlist.includes(movieTitle)) {
    watchlist.push(movieTitle);
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    alert(`${movieTitle} added to watchlist!`);
    displayWatchlist();
  } else {
    alert("Movie already added!");
  }
}

function removeFromWatchlist(movieTitle) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  watchlist = watchlist.filter(title => title !== movieTitle);
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  displayWatchlist();
}

function getWatchlistRecommendations() {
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

function displayWatchlistRecommendations() {
  if (!watchlistRecommendations) {
    return;
  }

  const recommended = getWatchlistRecommendations();

  if (recommended.length === 0) {
    watchlistRecommendations.innerHTML = `
      <div class="recommendation-card">
        <h3>More movies to watch</h3>
        <p>Add films to your watchlist and we will recommend more movies from the same genres.</p>
      </div>
    `;
    return;
  }

  watchlistRecommendations.innerHTML = `
    <div class="recommendation-card">
      <h3>Suggested next watches</h3>
      <div class="recommendation-list">
        ${recommended.map(movie =>
          `<span class="recommendation-pill">${movie.title}</span>`
        ).join("")}
      </div>
    </div>
  `;
}

function displayWatchlist() {
  if (!watchlistContainer) {
    return;
  }

  const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  if (watchlist.length === 0) {
    watchlistContainer.innerHTML = `
      <div class="watchlist-empty">
        <p>Your watchlist is empty. Add movies from the homepage to get recommendations.</p>
      </div>
    `;
    displayWatchlistRecommendations();
    return;
  }

  const watchedMovies = movies.filter(movie => watchlist.includes(movie.title));

  watchlistContainer.innerHTML = watchedMovies.map(movie => `
    <div class="watchlist-item">
      <div>
        <h3>${movie.title}</h3>
        <p>${movie.genre} • ⭐ ${movie.rating}</p>
      </div>
      <button class="remove-button" data-title="${movie.title}">Remove</button>
    </div>
  `).join("");

  watchlistContainer.querySelectorAll(".remove-button").forEach(button => {
    button.addEventListener("click", () => removeFromWatchlist(button.dataset.title));
  });

  displayWatchlistRecommendations();
}

displayWatchlist();