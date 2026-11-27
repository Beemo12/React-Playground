# React Playground

A small multi-page React site I built to practise the basics: components, props, state, routing and fetching data from an API.

<img width="1057" height="808" alt="screenshot of game" src="https://github.com/user-attachments/assets/68f5f6fa-9d43-4ebc-b45e-86a21881500f" />

## What's on it

- **Home:** a short intro and my top 10 list of the Fast & Furious films
- **Games:**
  - a random Pokémon, loaded from [PokéAPI](https://pokeapi.co), shown as a trading card in the colour of its type
  - a cookie clicker where you can buy grandmas that add extra cookies to every click
- **Contact:** how to reach me, plus a small FAQ about the site

## Built with

- React 19 with function components and hooks (`useState`, `useEffect`, `useCallback`)
- React Router (`HashRouter`, so it works on GitHub Pages)
- CSS Modules for component styles
- Vite for development and builds
- Vitest and Testing Library for unit tests
- GitHub Actions to test, build and deploy automatically

## Project structure

```
src/
├── main.jsx                 Entry point, sets up the router
├── App.jsx                  Header, navigation and routes
├── pages/                   One file per page (Home, Games, Contact)
├── components/              AboutMe, Top10, Pokemon, CookieClicker (+ their tests)
├── data/movies.js           The film list
└── utils/                   Small helper functions (grandma prices, Pokémon types)
```

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```
npm install
npm run dev
```

Other commands:

```
npm test         # run the unit tests
npm run lint     # check the code with ESLint
npm run build    # build the site into the dist folder
```

## What I learned

- Splitting a UI into reusable components and passing data with props
- Managing state, and why cookie prices must be rounded to keep the numbers whole
- Fetching from an API with loading and error states, and cancelling old requests
- Client-side routing with React Router
- Testing components with Vitest and Testing Library
- Automating tests and deployment with GitHub Actions
