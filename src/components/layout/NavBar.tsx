import React from "react";
import { Dumbbell } from "lucide-react";
import { Link, Links } from "react-router-dom";
import Button from "../ui/Button.tsx";

const NavBar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md">
      <div
        className="max-w-6xl mx-auto px-6 h-16 text-[var(--color-foreground)]
      flex justify-between items-center"
      >
        <Link
          to={"/"}
          className="flex items-center gap-2 text-[var(--color-foreground)]"
        >
          <Dumbbell className="w-6 h-6 text-[var(--color-accent)]" />
          <span className="font-semibold text-lg">GymAi</span>
        </Link>
        <nav>
          <>
            <Link to={"/auth/sign-in"}>
              <Button className="bg-black">Sign In</Button>
            </Link>
            <Link to={"/auth/sign-up"}>
              <Button>Sign Up</Button>
            </Link>
          </>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
