import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-5xl sm:text-6xl font-medium text-warm-100 mb-4">404</h1>
        <p className="text-base sm:text-lg text-warm-400 mb-6 font-normal leading-relaxed">
          This page does not exist.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-2 rounded-full border border-warm-400/25 bg-warm-900 text-warm-200 text-xs font-mono font-medium hover:bg-warm-50 hover:text-warm-950 hover:border-warm-50 transition-colors duration-200"
        >
          Back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
