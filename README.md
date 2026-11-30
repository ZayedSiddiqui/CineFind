# CineFind

CineFind is a simple movie search website. You type a movie name, see the results as cards, flip a card to see your options, open the full details, and save your favourites to a watchlist.

Imagine walking into a video store with a friend who knows every film. You say a name, they pull out the poster, tell you the plot and the rating, and keep a "to watch" pile for you. CineFind does the same thing on a web page.

## Features

- Search for movies using the OMDb API
- Interactive movie cards that flip when you click them
- A popup with full details: year, genre, director, actors, IMDb rating and plot
- A watchlist page where you can save and remove movies
- Your watchlist stays saved in your browser, even after you close the page

## Built with

- HTML
- CSS
- JavaScript (plain, no frameworks)
- [OMDb API](https://www.omdbapi.com/) for movie data
- Local Storage to save the watchlist

## Project structure

```
CineFind/
├── index.html          Opens the home page (needed for GitHub Pages)
├── HTML/
│   ├── index.html      Home page with search
│   ├── watchlist.html  Saved movies
│   └── about.html      About page
├── CSS/
│   └── style.css       All the styling
└── JavaScript/
    ├── app.js          Search, movie cards, details popup, add to watchlist
    └── watchlist.js    Shows and removes saved movies
```

## How to run

1. Download or clone this repository.
2. Open `HTML/index.html` in your browser.

That is all. There is nothing to install. You need an internet connection because the movie data comes from the OMDb API.

## About the API key

The project uses an OMDb API key written at the top of `JavaScript/app.js`. If the search stops working, get your own free key from [omdbapi.com](https://www.omdbapi.com/apikey.aspx) and replace the value of `API_KEY`.

## Put it online with GitHub Pages (optional)

1. Open the repository on GitHub and go to **Settings** and then **Pages**.
2. Under **Branch**, choose `main` and the `/ (root)` folder, then save.
3. After a minute your site will be live at `https://YOUR-USERNAME.github.io/CineFind/`.

## Author

Made by Zayed Siddiqui as a web development mini project.
