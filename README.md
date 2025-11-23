# Pavel MBAH-NDAM - Portfolio Website

A modern, fully responsive single-page portfolio website built with React, Vite, TypeScript, and Tailwind CSS. Featuring smooth scroll animations with Framer Motion and Intersection Observer for a premium user experience.

## 🎯 Features

- **Single-Page Application**: No routing, smooth vertical scrolling experience
- **Fully Responsive**: Mobile-first design that works perfectly on all devices
- **Scroll Animations**: Sections animate in as they come into view using Intersection Observer
- **Modern Stack**: React 18, Vite, TypeScript, Tailwind CSS, Framer Motion
- **Accessible Icons**: Lucide React icons throughout
- **Production Ready**: Optimized performance, clean code, best practices

## 📋 Sections

1. **Hero** - Introduction with CTA buttons and social links
2. **About** - Biography and key strengths
3. **Skills** - Competency grid with tech stack
4. **Projects** - 6 featured projects with descriptions and links
5. **Experience** - Animated timeline of work history
6. **Contact** - Contact form and social links
7. **Footer** - Navigation and footer information

## 🚀 Quick Start

### Prerequisites

- Node.js 16.x or higher
- pnpm (recommended) or npm

### Installation

1. **Clone or extract the project**

```bash
cd portfolio-website
```

2. **Install dependencies**

```bash
pnpm install
# or
npm install
```

3. **Start the development server**

```bash
pnpm dev
# or
npm run dev
```

The application will be available at `http://localhost:8080`

## 📦 Build for Production

```bash
pnpm build
# or
npm run build
```

This creates an optimized production build in the `dist/spa` directory.

## 🔧 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Query
- **UI Components**: Radix UI (pre-configured)
- **Form Management**: React Hook Form
- **Validation**: Zod

## 📁 Project Structure

```
client/
├── hooks/
│   └── useScrollAnimation.ts      # Intersection Observer hook
├── components/
│   ├── ui/                         # Pre-built UI components
│   └── AnimatedSection.tsx         # Wrapper for animated sections
├── sections/
│   ├── Hero.tsx                    # Hero section
│   ├── About.tsx                   # About section
│   ├── Skills.tsx                  # Skills grid
│   ├── Projects.tsx                # Projects showcase
│   ├── Experience.tsx              # Experience timeline
│   ├── Contact.tsx                 # Contact form
│   └── Footer.tsx                  # Footer
├── App.tsx                         # Main portfolio component
├── main.tsx                        # Entry point
└── global.css                      # Global styles & CSS variables

server/                             # Express backend (optional)
shared/                             # Shared types
```

## 🎨 Customization

### Update Personal Information

Edit the content in each section component:

- `client/sections/Hero.tsx` - Name, title, description
- `client/sections/About.tsx` - Biography and personal details
- `client/sections/Skills.tsx` - Skills and expertise
- `client/sections/Projects.tsx` - Featured projects
- `client/sections/Experience.tsx` - Work experience
- `client/sections/Contact.tsx` - Contact information and social links

### Modify Colors & Theme

Edit the CSS variables in `client/global.css`:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --accent: 210 40% 96.1%;
  /* ... other variables ... */
}
```

Or update the Tailwind config in `tailwind.config.ts` for more extensive customization.

### Add More Projects

In `client/sections/Projects.tsx`, add to the `projects` array:

```typescript
{
  title: 'Your Project Name',
  description: 'Project description',
  tags: ['React', 'Node.js', 'PostgreSQL'],
  image: 'image-url',
  link: 'project-url',
  github: 'github-url',
}
```

## ✨ Animation Behavior

- **Sections animate in** when they enter the viewport (triggered by Intersection Observer)
- **Cards scale and hover** with smooth transitions
- **Staggered children** for sequential animations
- **Smooth scroll behavior** across the entire page

### Custom Animation Hook

The `useScrollAnimation` hook manages visibility-based animations:

```typescript
const { ref, isInView } = useScrollAnimation();
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:

- **Mobile**: Default styles (320px+)
- **Tablet**: `md:` breakpoint (768px+)
- **Desktop**: Full-width optimized (1024px+)

All sections use responsive grids and flexible layouts.

## 🔗 Updating Links

Update the following links throughout the site:

- Social media links in `Hero.tsx` and `Footer.tsx`
- Contact form submission in `Contact.tsx`
- Project links in `Projects.tsx`
- Email and phone in `Contact.tsx` and `Footer.tsx`

## 📊 Performance

- **Vite** for fast development and optimized builds
- **Code splitting** automatic via Vite
- **Image optimization** recommended for project images
- **Intersection Observer** for efficient scroll animations

## 🧪 Testing

Run tests with:

```bash
pnpm test
# or
npm test
```

## 📄 License

© 2024 Pavel MBAH-NDAM. All rights reserved.

## 🤝 Support

For issues or questions, feel free to reach out or create an issue in the repository.

---

**Built with ❤️ using React, Tailwind CSS, and Framer Motion**
