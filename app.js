// Enter your OMDb API key here.
const API_KEY = "e381e53a";

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const movieContainer = document.getElementById("movieContainer");

const movieModal = document.getElementById("movieModal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

// Search for movies using the OMDb API.
async function searchMovies() {
    const movieName = searchInput.value.trim();

    if (movieName === "") {
        movieContainer.innerHTML = "<p class='message'>Please enter a movie name.</p>";
        return;
    }

    movieContainer.innerHTML = "<p class='message'>Searching movies...</p>";

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?s=${encodeURIComponent(movieName)}&apikey=${API_KEY}`
        );
        const data = await response.json();

        if (data.Response === "True") {
            displayMovies(data.Search);
        } else {
            movieContainer.innerHTML = "<p class='message'>No movies found. Try another search.</p>";
        }
    } catch (error) {
        movieContainer.innerHTML = "<p class='message'>Something went wrong. Please try again.</p>";
    }
}

// Create a movie card with a front and a back.
function displayMovies(movies) {
    movieContainer.innerHTML = "";

    movies.forEach(function(movie) {
        const card = document.createElement("div");
        card.className = "movie-card";

        const cardInner = document.createElement("div");
        cardInner.className = "movie-card-inner";

        const front = document.createElement("div");
        front.className = "movie-card-face movie-card-front";

        const poster = document.createElement("img");
        poster.src = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster";
        poster.alt = movie.Title + " poster";

        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const year = document.createElement("p");
        year.textContent = movie.Year;

        const hint = document.createElement("p");
        hint.className = "flip-hint";
        hint.textContent = "Click card to see options";

        front.appendChild(poster);
        front.appendChild(title);
        front.appendChild(year);
        front.appendChild(hint);

        const back = document.createElement("div");
        back.className = "movie-card-face movie-card-back";

        const backTitle = document.createElement("h3");
        backTitle.textContent = movie.Title;

        const backYear = document.createElement("p");
        backYear.textContent = movie.Year + " • " + movie.Type;

        const detailsButton = document.createElement("button");
        detailsButton.textContent = "View Details";
        detailsButton.addEventListener("click", function(event) {
            event.stopPropagation();
            showMovieDetails(movie.imdbID);
        });

        const watchlistButton = document.createElement("button");
        watchlistButton.textContent = "Add to Watchlist";
        watchlistButton.className = "secondary-button";
        watchlistButton.addEventListener("click", function(event) {
            event.stopPropagation();
            addToWatchlist(movie);
        });

        back.appendChild(backTitle);
        back.appendChild(backYear);
        back.appendChild(detailsButton);
        back.appendChild(watchlistButton);

        cardInner.appendChild(front);
        cardInner.appendChild(back);
        card.appendChild(cardInner);

        // Clicking the card flips it. Clicking a button runs that button's action.
        card.addEventListener("click", function() {
            card.classList.toggle("is-flipped");
        });

        movieContainer.appendChild(card);
    });
}

// Save a movie in the browser's Local Storage.
function addToWatchlist(movie) {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    const alreadyAdded = watchlist.some(function(item) {
        return item.imdbID === movie.imdbID;
    });

    if (alreadyAdded) {
        alert("This movie is already in your watchlist.");
        return;
    }

    watchlist.push(movie);
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    alert("Movie added to your watchlist!");
}

// Fetch and show the complete movie information in the popup.
async function showMovieDetails(id) {
    modalDetails.innerHTML = "<p>Loading movie details...</p>";
    movieModal.style.display = "flex";

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?i=${encodeURIComponent(id)}&apikey=${API_KEY}`
        );
        const movie = await response.json();

        if (movie.Response === "False") {
            modalDetails.innerHTML = "<p>Movie details could not be found.</p>";
            return;
        }

        const poster = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster";

        modalDetails.innerHTML = `
            <img src="${poster}" alt="Movie poster">
            <h2>${movie.Title}</h2>
            <p><strong>Year:</strong> ${movie.Year}</p>
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>Director:</strong> ${movie.Director}</p>
            <p><strong>Actors:</strong> ${movie.Actors}</p>
            <p><strong>IMDb Rating:</strong> ${movie.imdbRating}</p>
            <p><strong>Plot:</strong> ${movie.Plot}</p>
        `;
    } catch (error) {
        modalDetails.innerHTML = "<p>Could not load movie details. Please try again.</p>";
    }
}

// Close the popup using the close button or by clicking outside it.
closeModal.addEventListener("click", function() {
    movieModal.style.display = "none";
});

movieModal.addEventListener("click", function(event) {
    if (event.target === movieModal) {
        movieModal.style.display = "none";
    }
});

// Start a search when the Search button is clicked or Enter is pressed.
searchButton.addEventListener("click", searchMovies);

searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchMovies();
    }
});
