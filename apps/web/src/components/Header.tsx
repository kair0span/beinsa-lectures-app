import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { LibraryBig } from "lucide-react";
import { useSession, signOut } from "#/auth-client";
import { ModeToggle } from "./mode-toggle";

export default function Header() {
  const { data: session, isPending } = useSession();
  return (
    <header className="mx-auto flex h-full max-w-7xl p-3 items-center justify-between backdrop-blur-3xl sticky top-2 z-50 gap-6 px-4 sm:px-6 lg:px-8 rounded-4xl">
      <Link to="/" className="text-2xl font-bold flex items-center gap-2">
        <LibraryBig className="w-8 h-8" />
        <span className=" font-semibold text-lg tracking-tight">
          Beinsa Lectures
        </span>
      </Link>
      <nav className="flex gap-4">
        {isPending ? null : session ? (
          <>
            <span className="text-sm text-black-500 dark:text-black-400 mt-2">
              {session.user.email}
            </span>
            <Button onClick={() => signOut()} className="text-sm px-3 py-1.5n">
              Sign out
            </Button>
          </>
        ) : (
          <>
            <Button asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/signup">Sign up</Link>
            </Button>
          </>
        )}
        <ModeToggle />
      </nav>
    </header>
  );
}
