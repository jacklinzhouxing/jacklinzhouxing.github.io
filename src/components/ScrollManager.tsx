import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the section named in the URL hash (e.g. /#news) after a route change,
// and to the top of the page otherwise. React Router does neither by itself, so
// without this, links from a research page back to a homepage section land at the top.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer: number | undefined;
    const scrollToTarget = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
      } else if (tries++ < 20) {
        timer = window.setTimeout(scrollToTarget, 50);
      }
    };
    scrollToTarget();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
