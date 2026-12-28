import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "News", href: "#news" },
  { label: "Research", href: "#research" },
  { label: "Teaching", href: "#teaching" },
  { label: "Engagement", href: "#engagement" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

// On the homepage the links are plain in-page anchors. On a research page they
// go back to the homepage, and ScrollManager scrolls to the section.
const NavItem = ({
  onHome,
  href,
  className,
  children,
  onClick,
}: {
  onHome: boolean;
  href: string;
  className: string;
  children: ReactNode;
  onClick?: () => void;
}) =>
  onHome ? (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  ) : (
    <Link to={`/${href}`} className={className} onClick={onClick}>
      {children}
    </Link>
  );

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const onHome = useLocation().pathname === "/";


  return (
    <nav className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-sm border-b border-border">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <NavItem onHome={onHome} href="#home" className="font-serif-display text-lg font-semibold text-foreground whitespace-nowrap">
          Jack Linzhou Xing
        </NavItem>
        <div className="hidden md:flex gap-5 text-[13px] lg:text-sm font-medium text-muted-foreground tracking-wide">
          {navItems.map((item) => (
            <NavItem
              onHome={onHome}
              key={item.label}
              href={item.href}
              className="hover:text-primary transition-colors duration-200"
            >
              {item.label}
            </NavItem>
          ))}
        </div>
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <NavItem
              onHome={onHome}
              key={item.label}
              href={item.href}
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavItem>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
