# Auth Screens (Login & Register)

This project is a simple, responsive authentication UI built with React + TypeScript and Tailwind classes. It provides side-by-side login and registration flows with friendly validation, loading states, and light/dark styling.

## Features

- support 2 modes: dark mode and light mode.
- Client-side validation for email format, password length, and matching confirmation on registration.
- Disabled submit buttons until required fields are filled; login shows a brief loading state.

## Tech

- React 19 + TypeScript (Create React App 5)
- Tailwind CSS utilities (configured via `tailwind.config.js`)
- Assets in `public` (`login_*` / `register_*` illustrations)

## Getting Started

Prerequisites: Node 18+ is recommended. Use either Yarn or npm.

```bash
# install dependencies
yarn

# start dev server (uses PORT from .env, default here is 3333)
yarn start

# run tests
yarn test

# production build
yarn build
```

The app runs at `http://localhost:3333` (set via `PORT` in `.env`).

## Project Structure

- `src/App.tsx`: switches between login/register screens.
- `src/components/Login.tsx`: login form with email/password validation, remember-me checkbox, and loading feedback.
- `src/components/Register.tsx`: registration form with name/email/password confirmation checks.
- `src/types/auth.ts`: shared type for auth mode toggling.
- `src/index.css`: Tailwind base imports and light/dark helpers.
- `public/`: static illustrations.

## Screenshots
![Login — light web](public/screenshot/screenshot%20login%20page%20light%20web.png)
![Login — dark web](public/screenshot/screenshot%20login%20page%20dark%20web.png)
![Register — light web](public/screenshot/screenshot%20register%20page%20light%20web.png)
![Register — dark web](public/screenshot/screenshot%20register%20page%20dark%20web.png)
![Login — light mobile](public/screenshot/screenshot%20login%20page%20light%20mobile.png)
![Login — dark mobile](public/screenshot/screenshot%20login%20page%20dark%20mobile.png)
![Register — light mobile](public/screenshot/screenshot%20register%20page%20light%20mobile.png)
![Register — dark mobile](public/screenshot/screenshot%20register%20page%20dark%20mobile.png)

## Screen Recordings
- [Login — light mode](public/screen%20record/screen%20record%20login%20light%20mode.mov)
- [Login — dark mode](public/screen%20record/screen%20record%20login%20dark%20mode.mov)
- [Register — light mode](public/screen%20record/screen%20record%20register%20light%20mode.mov)
- [Register — dark mode](public/screen%20record/screen%20record%20register%20dark%20mode.mov)

## Notes

- The forms are frontend-only for demos
- Dark mode styles are present—apply a `.dark` class on the root element to activate.
