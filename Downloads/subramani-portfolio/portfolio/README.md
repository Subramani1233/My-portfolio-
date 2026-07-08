# Subramani — Portfolio

An interactive portfolio built with React + Vite, designed as an open design canvas
(rulers, a floating toolbar, and "artboard" sections) to reflect a UI/UX designer's workflow.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> /dist
npm run preview    # preview the production build
```

## Structure

```
src/
  components/
    Rulers.jsx                 top/left ruler decoration
    CursorTag.jsx               multiplayer-style cursor label
    Toolbar.jsx                 floating nav pill
    ArtboardFrame.jsx           reusable "artboard" section wrapper
    Hero.jsx
    About.jsx
    Experience.jsx
    Skills.jsx
    EducationAchievements.jsx
    Contact.jsx
  App.jsx
  index.css
```

Edit the content directly inside each component in `src/components/` to update text,
links, or skills.
