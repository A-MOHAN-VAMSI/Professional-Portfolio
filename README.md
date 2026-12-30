# Mohan Vamsi - AI & Full-Stack Portfolio

A modern developer portfolio showcasing AI, machine learning, automation, full-stack development, internship experience, and selected projects.

**Live site:** [ai-portfolio-three-delta.vercel.app](https://ai-portfolio-three-delta.vercel.app/)

## Preview

### Home

![Portfolio home page](public/previews/home.png)

The home page introduces Mohan Vamsi as an AI & full-stack developer, highlights core disciplines and skills, and presents selected projects through a responsive editorial-style layout.

### About

![Portfolio about page](public/previews/about.png)

The about page covers education, internships, professional journey, certifications, focus areas, resume access, and GitHub profile.

### Contact

![Portfolio contact page](public/previews/contact.png)

The contact page provides direct email, GitHub, LinkedIn, and resume links, along with a form that prepares an email in the visitor's mail application.

## Featured Sections

- **Hero:** Professional introduction, availability status, profile image, and primary calls to action
- **About:** Education, experience, learning journey, and core disciplines
- **Selected Work:** AI, computer vision, full-stack, real-time, finance, and hardware projects
- **Technology Stack:** AI/ML and web/data tools used across the portfolio
- **Contact:** Direct channels and a pre-filled email form
- **Responsive navigation:** Desktop and mobile-friendly site navigation
- **Motion:** Scroll reveals, marquee animation, counters, and smooth scrolling

## Selected Projects

| Project | Category | Description |
| --- | --- | --- |
| AI Desktop Assistant | Voice AI & Automation | Voice-first assistant that understands spoken commands and performs desktop tasks. |
| Gesture Recognition System | Computer Vision | Real-time hand gesture recognition using OpenCV and MediaPipe. |
| StudyBuddy | Full-Stack & EdTech | Student and administrator platform for managing work and data. |
| Epsilon Real Time Collaboration | Real-Time Web | Shared workspace collaboration with updates visible as users work. |
| Peer Review Platform | Collaboration | Submission, peer feedback, and evaluation workflow for academic projects. |
| EpsilonTrader | AI & Finance | Machine-learning market analysis presented through a Streamlit application. |
| Chatty Dustbin | Smart Hardware & AI | Interactive smart dustbin combining sensors and AI logic. |

## Technology Stack

### Application

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lenis smooth scrolling
- Lucide React

### AI & Data

- Python
- Machine Learning
- Generative AI
- OpenCV
- MediaPipe
- Streamlit
- Node.js
- MySQL

## Project Structure

```text
app/
  page.tsx          # Home page
  about/page.tsx    # About and experience
  mail/page.tsx     # Contact page
  globals.css       # Global styles and theme
components/         # Shared navigation, footer, cards, motion, and UI components
lib/content.ts      # Centralized portfolio content and project data
public/
  profile-2.png     # Profile image
  resume.pdf        # Downloadable resume
  previews/         # README website previews
```

## Getting Started

### Requirements

- Node.js 18.18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Customize the Portfolio

Most portfolio content is centralized in `lib/content.ts`. Update this file to change:

- Name, role, email, GitHub, LinkedIn, and resume
- Hero text and availability
- Education and internship details
- Technology groups
- Project names, summaries, tags, links, and visual styles
- CTA and contact messaging

The reusable pages and components are located under `app/` and `components/`.

## Deployment

The portfolio can be deployed directly to Vercel:

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Use the Next.js project preset.
4. Deploy.

## Author

**Mohan Vamsi**  
AI & Full-Stack Developer

- Email: [vamsiinternship078@gmail.com](mailto:vamsiinternship078@gmail.com)
- GitHub: [A-MOHAN-VAMSI](https://github.com/A-MOHAN-VAMSI)
- LinkedIn: [Akula Mohan Vamsi](https://www.linkedin.com/in/akula-mohan-vamsi-445a6936a/)
