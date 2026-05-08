const moviesContainer = document.getElementById("moviesContainer");

function displayMovies(movieArray) {

  const pagePath = window.location.pathname;
  const imagePathPrefix = pagePath.includes('/pages/') ? '../assets/images/' : 'assets/images/';

  moviesContainer.innerHTML = "";

  movieArray.forEach(movie => {

    const movieCard = document.createElement("div");

    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <img src="${imagePathPrefix + movie.image}" alt="${movie.title}">

      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>${movie.genre}</p>
        <p>⭐ ${movie.rating}</p>

        <button onclick="addToWatchlist('${movie.title}')">
          Add to Watchlist
        </button>
      </div>
    `;

    moviesContainer.appendChild(movieCard);
  });
}