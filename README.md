# Basic Acts

Film reviews, films and writing by Todd Perumal. Built with [Eleventy](https://www.11ty.dev/), hosted on Vercel.

## Add a review

Make a new file in `src/reviews/`, named after the film, like `src/reviews/aftersun.md`:

```markdown
---
title: Aftersun
director: Charlotte Wells
year: 2022
runtime: 101 min
grade: A
date: 2026-12-12
excerpt: "One line that hooks the reader. Shows on the home page."
---

Your review goes here.
```

- `grade` is a letter grade from A+ to F, like `A-` or `B+`.
- `date` is the day you reviewed it. Newest shows first.
- Optional: `color: "#3a5bff"` picks the tile color. `draft: true` hides it.

Films go in `src/films/` (`title`, `kind`, `year`, `runtime`, `date`, optional `still` image path) and essays in `src/writing/` (`title`, `kind`, `date`). Put images in `src/images/`.

## Run it locally

```sh
npm install
npm start      # http://localhost:8080
npm run build  # writes the site to _site/
```
