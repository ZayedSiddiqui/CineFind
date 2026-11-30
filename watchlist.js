const watchlistContainer = document.getElementById("watchlistContainer");

// Read saved movies from Local Storage and display them.
function displayWatchlist() {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    watchlistContainer.innerHTML = "";

    if (watchlist.length === 0) {
        watchlistContainer.innerHTML = "<p class='message'>Your watchlist is empty. Add some movies!</p>";
        return;
    }

    watchlist.forEach(function(movie) {
        const card = document.createElement("div");
        card.className = "watchlist-card";

        const poster = document.createElement("img");
        poster.src = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster";
        poster.alt = movie.Title + " poster";

        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const year = document.createElement("p");
        year.textContent = movie.Year;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function() {
            removeMovie(movie.imdbID);
        });

        card.appendChild(poster);
        card.appendChild(title);
        card.appendChild(year);
        card.appendChild(removeButton);
        watchlistContainer.appendChild(card);
    });
}

// Remove the selected movie and refresh the page display.
function removeMovie(id) {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    watchlist = watchlist.filter(function(movie) {
        return movie.imdbID !== id;
    });

    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    displayWatchlist();
}

displayWatchlist();
