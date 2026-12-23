# Built Right Construction – React.js Website

## 1. Project Overview

Built Right Construction is a responsive construction company website developed using React.js. The website showcases the company's construction services, completed projects, company information, and contact details.

It includes a homepage, navigation bar, hero section, service categories, project showcase, company statistics, partner section, quote request form, and footer.

The main objective is to create a professional, user-friendly website that works across desktop, tablet, and mobile devices.

## 2. Technology Used

- React.js – Frontend library
- Vite – Development and build tool
- JavaScript – Programming language
- HTML5 – Website structure
- CSS3 – Styling and responsive design
- Lucide React – Icons
- Google Fonts – Plus Jakarta Sans and Inter

## 3. Installation Instructions

Follow these steps to run the project locally.

**Step 1: Clone the repository**

```bash
git clone https://github.com/Sadham1412/Built-Right-.git
```

**Step 2: Navigate to the project folder**

```bash
cd built-right
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Install Lucide React**

```bash
npm install lucide-react
```

## 4. Development Command

To start the local development server:

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:5173/
```

## 5. Build Command

To create the production build:

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

## 6. Deployment Instructions

The project can be deployed using Vercel or Netlify.

**Vercel Deployment:**

1. Push the project to GitHub.
2. Visit https://vercel.com/
3. Import the GitHub repository.
4. Select Vite as the framework preset.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Click Deploy.

**Netlify Deployment:**

1. Push the project to GitHub.
2. Visit https://www.netlify.com/
3. Import the GitHub repository.
4. Set the build command to `npm run build`.
5. Set the publish directory to `dist`.
6. Deploy the website.

## 7. Dependencies

Main dependencies:

- react
- react-dom
- lucide-react

Development dependencies:

- vite
- @vitejs/plugin-react
- eslint

The exact installed versions are available in `package.json`.

## 8. Environment Configuration

No environment variables are currently required.

The project uses frontend components and does not currently connect to an external backend or database.

## 9. Assumptions

- The website represents a fictional construction company named Built Right Construction.
- Company contact information and project details are sample data.
- Images are loaded from external image URLs.
- The website is designed as a frontend demonstration.
- The quote form is intended to demonstrate user input and form validation.

## 10. Known Limitations

- The quote request form does not currently send information to a backend or email service.
- The newsletter subscription is a frontend demonstration only.
- No database is connected.
- Social media links are placeholders.
- Project information and company statistics are sample content.
- Internet access is required to load externally hosted images and Google Fonts.

## 11. API Documentation

No external APIs are currently integrated.

The website uses React state to manage the quote form and frontend interactions.
