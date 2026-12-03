# EduIT

A beginner-friendly learning site built with React and Next.js (App Router). It has three sections (IT Basics, Cybersecurity and Cloud Computing), each with lesson cards and a progress tracker. Progress is saved in the browser's localStorage.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit the content

All lessons live in `data/sections.js`. Add or change a lesson there and the cards and progress bars update automatically.

## Deploy with AWS Amplify

With AWS CLI v2 installed and credentials configured:

```bash
aws amplifygen3 create --name eduit   # writes amplify.jsonc
aws amplifygen3 deploy                # deploys to the preview environment
```

The deploy output prints a `Visit:` URL. Commit `amplify.jsonc` to your repository; don't commit `.amplify/`.
