# SwarmVerse - Next.js Starter Project

## About The Project

SwarmVerse is a modern, responsive website built to showcase a visionary platform for a new ownership economy. It's designed to represent a hyper-realistic 3D world where real-world assets are transmuted into interactive digital objects. The project features a professional design with multiple sections, a clean component structure, and a focus on a futuristic, immersive aesthetic.

**Project Category:** Web Application - Finance / Blockchain Technology

## Tools & Frameworks

This project is built with a modern, robust, and scalable tech stack:

- **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications with the App Router.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that enhances code quality and developer experience.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid and custom UI development.
- **[ShadCN UI](https://ui.shadcn.com/)**: A collection of beautifully designed, accessible, and reusable React components.
- **[Lucide React](https://lucide.dev/)**: A simply beautiful and consistent icon library.

## Project Structure

The project follows a standard Next.js App Router structure, promoting a clean and organized codebase.

```
.
├── src
│   ├── app                 # Main application routes and global styles
│   │   ├── globals.css     # Global CSS, Tailwind directives, and theme variables
│   │   ├── layout.tsx      # Root layout component for the entire application
│   │   └── page.tsx        # The main landing page component
│   ├── components          # Reusable React components
│   │   ├── sections        # Components for each major section of the landing page
│   │   ├── ui              # ShadCN UI components (Button, Card, etc.)
│   │   ├── footer.tsx      # Site-wide footer
│   │   ├── header.tsx      # Site-wide header
│   │   └── icons.tsx       # Custom SVG icon components
│   ├── hooks               # Custom React hooks
│   │   └── use-toast.ts    # Hook for managing toast notifications
│   └── lib                 # Utility functions and library configurations
│       ├── utils.ts        # Helper functions (e.g., `cn` for classnames)
│       └── placeholder-images.ts # Placeholder image data
├── public                  # Static assets (images, fonts, etc.)
├── tailwind.config.ts      # Tailwind CSS configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
└── README.md               # This file
```

## Getting Started

Follow these instructions to set up and run the project locally for development.

### Prerequisites

You need to have [Node.js](https://nodejs.org/en/) (version 18 or later) and npm installed on your machine.

### 1. Install Dependencies

Navigate to the project's root directory and run the following command to install all the necessary dependencies listed in `package.json`:

```bash
npm install
```

### 2. Run the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
```

This will start the application in development mode with hot-reloading enabled. You can view the project by opening [http://localhost:9002](http://localhost:9002) in your browser.

Any changes you make to the source files will be automatically reflected in the browser.
