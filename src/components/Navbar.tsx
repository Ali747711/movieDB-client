import { WithIcons } from '@/components/Hero-toggle';

interface NavbarProps {
  onSearchOpen: () => void;
}

const Navbar = ({ onSearchOpen }: NavbarProps) => {
  return (
    <nav className="flex items-center justify-between py-4 mb-8 border-b border-border">
      <div className="flex items-center gap-2">
        <span className="text-2xl">🎬</span>
        <span className="font-bold text-xl tracking-tight">MovieDB</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onSearchOpen}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-muted/50 hover:bg-muted text-sm text-muted-foreground transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <span>Search</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 bg-background border border-border rounded px-1.5 py-0.5 text-xs font-mono">
            ⌘K
          </kbd>
        </button>
        <WithIcons />
      </div>
    </nav>
  );
};

export default Navbar;
