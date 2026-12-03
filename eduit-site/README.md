# EduIT

A beginner-friendly learning site built with plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Structure

```
index.html      Home: paths, overall progress
section.html    A learning section (?s=it-basics | cybersecurity | cloud-computing)
lesson.html     A lesson with key points and a quick quiz (?s=...&l=...)
css/styles.css  All styles (light and dark mode)
js/data.js      All lesson content: edit this to add or change lessons
js/app.js       Rendering, progress tracking (localStorage) and quizzes
```

## Add a lesson

Add an object to a section's `lessons` array in `js/data.js` with a unique `id`, `title`, `description`, `level`, `minutes`, `content` (array of paragraphs), `points` (array of key points) and a `quiz` (`question`, `options`, `answer` index, `explanation`).

## Deploy

It's a static site, so any static host works. With AWS Amplify (AWS CLI v2 installed and credentials configured), run from this folder:

```bash
aws amplifygen3 create --name eduit
aws amplifygen3 deploy
```
