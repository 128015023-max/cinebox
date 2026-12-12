# CineBox

A movie browsing site built with plain HTML, CSS and JavaScript (no frameworks, no build step).

Live site: https://128015023-max.github.io/cinebox/

## Features
- Real posters and summaries, loaded from Wikipedia's public API (falls back to a colour poster if offline)
- Click any movie for a details dialog: director, runtime, language, genres, summary, trailer search and a Wikipedia link
- Search by title (press / to jump to the search box)
- Filter by genres, language, minimum rating and a release date range
- Sort by rating, newest, oldest, shortest or title
- Watchlist with a heart button, and a watchlist-only view
- Rate movies from 1 to 5 stars (saved in your browser)
- Similar-movie suggestions inside every details dialog
- Movie night roulette: picks a random movie from whatever your filters currently show
- Responsive, keyboard friendly and respects reduced-motion settings

## Run it
Open index.html in a browser, or use the Live Server extension in VS Code. Posters need an internet connection.

## How it works
- script.js holds a hard-coded list of 20 movies (ratings are approximate) and does all filtering and sorting in the browser
- Posters and summaries come from the Wikipedia REST summary endpoint and are cached in sessionStorage
- Watchlist and ratings are kept in localStorage

## Credits
Posters and summaries come from Wikipedia (text under CC BY-SA). This is a learning project and is not affiliated with any studio.

## Rebuilt
The original version was lost in a PC crash. This is a fresh rebuild, expanded with a details view, watchlist and more.
