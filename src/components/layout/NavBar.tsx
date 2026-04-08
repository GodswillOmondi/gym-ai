import React from "react";
import { Dumbbell } from "lucide-react";
import { Link, Links } from "react-router-dom";

const NavBar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md">
      <div
        className="max-w-6xl mx-auto px-6 h-16 text-[var(--color-foreground)]
      flex"
      >
        <Link
          to={"/"}
          className="flex items-center gap-2 text-[var(--color-foreground)]"
        >
          <Dumbbell />
          <span>GymAi</span>
        </Link>
      </div>
    </header>
  );
};

export default NavBar;
