# SwarmVerse - Next.js Starter Project

This is a starter project for a modern, responsive website built with Next.js, React, and Tailwind CSS. It features a professional design with multiple sections, a clean component structure, and a focus on a hyper-realistic 3D aesthetic.

## Project Structure

The project follows a standard Next.js App Router structure.

```
.
├── src
│   ├── app                 # Main application routes and layout
│   │   ├── globals.css     # Global CSS styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout component
│   │   └── page.tsx        # The main landing page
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

## Tools & Frameworks

- **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[ShadCN UI](https://ui.shadcn.com/)**: A collection of beautifully designed, accessible, and customizable React components.
- **[Lucide React](https://lucide.dev/)**: A simply beautiful and consistent icon library.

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
