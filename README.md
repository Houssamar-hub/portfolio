# Houssam Elarsaoui - 3D Portfolio Website

A modern, professional, and interactive 3D portfolio website for a full-stack developer showcasing projects, skills, and experience with futuristic design and smooth animations.

## 🎯 Features

- **Hero Section**: Full-screen introduction with 3D animated background, typing effect, and call-to-action buttons
- **About Me**: Professional introduction with 3D avatar and key strengths
- **Skills Section**: Interactive 3D skill cards with proficiency indicators
- **Projects Gallery**: Showcase of projects with hover effects, descriptions, and links
- **Experience & Education**: Timeline with expandable cards
- **Contact Form**: Fully functional contact form with validation
- **3D Elements**: Particles, rotating geometries, and interactive 3D objects
- **Smooth Animations**: Powered by Framer Motion for fluid interactions
- **Glassmorphism UI**: Modern glass-effect design throughout
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop devices
- **Dark Theme**: Professional black and blue color scheme

## 🚀 Tech Stack

- **React.js** - UI Framework
- **Three.js** - 3D Graphics
- **React Three Fiber** - React renderer for Three.js
- **Framer Motion** - Animation Library
- **Tailwind CSS** - Styling and Utilities
- **Vite** - Build Tool and Dev Server

## 📦 Installation

1. Navigate to the project directory:

```bash
cd "portfolio v finalle"
```

2. Install dependencies:

```bash
npm install
```

## 🏃 Getting Started

### Development Server

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   ├── AnimatedBackground.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── Footer.jsx
│   │   └── index.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'dark-bg': '#0a0e27',
      'dark-secondary': '#1a1f3a',
      'blue-neon': '#00d4ff',
      // ... more colors
    }
  }
}
```

### Content

- Update personal information in respective component files
- Modify project data in `src/components/Projects.jsx`
- Update skills in `src/components/Skills.jsx`
- Customize experience/education in `src/components/Experience.jsx`

### 3D Elements

Customize 3D objects in:

- `src/components/AnimatedBackground.jsx` - Background particles and shapes
- `src/components/About.jsx` - Avatar 3D model
- `src/components/Skills.jsx` - Skill card 3D geometries

## 🔗 Links & Social Media

Update social media links and contact information in:

- `src/components/Navigation.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ✨ Key Features Explained

### 3D Background

The hero section features a dynamic 3D background with:

- Floating particles
- Rotating wireframe geometries
- Smooth camera animation

### Typing Animation

The hero section includes a realistic typing effect that animates the developer's title character by character.

### Glassmorphism

UI elements use the glassmorphism effect:

- Backdrop blur
- Semi-transparent backgrounds
- Frosted glass appearance

### 3D Skill Cards

Each skill card contains a rotating 3D geometric shape that provides visual interest and interactivity.

### Smooth Scrolling

All page transitions and scrolling behaviors are smooth and optimized for performance.

## 🎯 Performance Optimization

- Lazy loading of components with Framer Motion's `whileInView`
- Optimized Three.js rendering
- CSS animations where possible instead of JS
- Efficient state management

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 About the Developer

Houssam Elarsaoui is a full-stack developer specializing in creating modern, interactive web applications with cutting-edge technologies.

- 🌐 [Website](https://portfolio-example.com)
- 💼 [LinkedIn](https://linkedin.com)
- 🐙 [GitHub](https://github.com)
- 📧 [Email](mailto:houssam@example.com)

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Happy coding! 🚀**
