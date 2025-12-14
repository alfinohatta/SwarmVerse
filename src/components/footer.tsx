import { SwarmVarseLogo } from './icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="section-container flex flex-col sm:flex-row justify-between items-center py-6">
        <div className="flex items-center gap-2">
          <SwarmVarseLogo className="h-6 w-6" />
          <span className="font-bold font-headline">SwarmVerse</span>
        </div>
        <p className="text-sm text-muted-foreground mt-4 sm:mt-0">
          &copy; {currentYear} SwarmVerse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
