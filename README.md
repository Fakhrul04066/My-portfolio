# MD Fakhrul Hasan Portfolio

A modern, responsive personal portfolio website for MD Fakhrul Hasan, built with React, Vite, JavaScript, Tailwind CSS, Lucide React, and Framer Motion.

## Overview

This project is a polished developer-focused portfolio website highlighting:

- academic background and journey
- technical skills and categories
- featured projects
- competitive programming interests
- contact information and a client-side contact form

## Tech stack

- React
- Vite
- JavaScript
- Tailwind CSS
- Lucide React
- Framer Motion

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

## Build for production

```bash
npm run build
```

## Build command

```bash
npm run build
```

## Output directory

```text
dist
```

## Update portfolio information

All editable information is stored in [src/data/portfolioData.js](src/data/portfolioData.js).

Update sections such as:

- personal details
- social links
- education
- skills
- projects
- problem solving topics
- languages

## Add the profile image

Place your profile image in the project public folder at:

```text
public/profile.jpg
```

The site references this image as:

```js
const profileImage = "/profile.jpg";
```

## Add the CV

Place your CV PDF in the project public folder at:

```text
public/MD_Fakhrul_Hasan_CV.pdf
```

The website uses the file as:

```js
const cvFile = "/MD_Fakhrul_Hasan_CV.pdf";
```

The CV download button uses the HTML download attribute.

> Note: The project includes a comment in the navbar component explaining that the CV PDF must be placed in the public folder.

## Update project links

The project links for the first two projects are placeholders in [src/data/portfolioData.js](src/data/portfolioData.js):

- REPLACE_WITH_CUET_DSW_WEBSITE_REPOSITORY_URL
- REPLACE_WITH_CUET_DSW_WEBSITE_LIVE_URL
- REPLACE_WITH_CUET_DSW_APP_REPOSITORY_URL
- REPLACE_WITH_CUET_DSW_APP_DEMO_URL

Replace them with real repository and demo URLs when available.

## Deploy to Vercel

1. Push the project to GitHub.
2. Create a new Vercel project and import the repository.
3. Use the default build settings:
   - Build command: npm run build
   - Output directory: dist
4. Deploy.

## Configure a contact form service

The current contact form is client-side only and uses a local placeholder flow. If you want a working form later, you can integrate:

- Formspree
- EmailJS
- Web3Forms

Do not add secrets to the repository. Use environment variables if you connect a future service.

## Placeholders that must be replaced

- CUET DSW website repository URL
- CUET DSW website live URL
- CUET DSW mobile app repository URL
- CUET DSW mobile app demo URL
- Profile image file in public/profile.jpg
- CV PDF file in public/MD_Fakhrul_Hasan_CV.pdf

## Project structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Education.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── CompetitiveProgramming.jsx
│   ├── LanguageSection.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── portfolioData.js
├── App.jsx
├── main.jsx
└── index.css
```
