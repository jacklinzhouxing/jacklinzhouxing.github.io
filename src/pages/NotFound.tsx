import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

const NotFound = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <main className="max-w-3xl mx-auto px-6 py-24">
      <p className="text-sm font-mono-data text-primary mb-3">404</p>
      <h1 className="text-2xl md:text-3xl font-serif-display font-semibold mb-2">Page not found</h1>
      <div className="w-12 h-px bg-primary/40 mb-8" />
      <p className="text-[15px] text-foreground/80 leading-relaxed mb-8">
        The page you were looking for does not exist or has moved. You can go back to the homepage or browse the research areas.
      </p>
      <div className="flex flex-wrap gap-4 text-sm">
        <Link to="/" className="text-primary underline underline-offset-2 hover:text-primary/70">
          Homepage
        </Link>
        <Link to="/#research" className="text-primary underline underline-offset-2 hover:text-primary/70">
          Research
        </Link>
        <Link to="/#cv" className="text-primary underline underline-offset-2 hover:text-primary/70">
          CV
        </Link>
      </div>
    </main>
  </div>
);

export default NotFound;
