# Powerkicks Taekwondo

**More than kicks. Built on discipline.**

[Visit the live website — powerkickstkd.com](https://powerkickstkd.com)

The official website of Powerkicks Taekwondo in Cavite, Philippines. Students
and parents can find training schedules across all four branches, browse photos,
read team news, and get in touch with the gym.

## Explore the website

| Page | What visitors can find |
| --- | --- |
| Home | An introduction to Powerkicks and its training philosophy |
| Schedule | Training days and times for Imus Bucandala Main Gym, Robinsons General Trias, Waltermart Dasmariñas, and The District Imus |
| Gallery | Photos from training and the Powerkicks community |
| News | Team updates, competition highlights, and article pages |
| Contact | Contact details, social accounts, and the main gym address |

## Run locally

Install Node.js 22.12 or later and npm, then run:

```sh
git clone https://github.com/ajrobrigado23/powerkicks-website.git
cd powerkicks-website
npm ci
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Project commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally after building |

## Where to update content

| If you want to change… | Start here |
| --- | --- |
| Branch schedules and locations | [Schedule components and data](src/components/sections/schedule/) |
| News titles, descriptions, and images | [News data](src/data/news.js) |
| The article layout and current article body | [NewsArticle.jsx](src/pages/NewsArticle.jsx) |
| Contact details and social accounts | [ContactHero.jsx](src/components/sections/contact/ContactHero.jsx) |
| Navigation menu links | [Navigation data](src/data/navigation.js) |
| Page URLs | [App.jsx](src/App.jsx) |

## Built with

- **React and React Router** for page components and navigation
- **Vite** for local development and production builds
- **Tailwind CSS** for styling and responsive layouts
- **GSAP and Lenis** for animation and smooth scrolling