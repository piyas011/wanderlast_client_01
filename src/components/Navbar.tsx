"use client";

import { useState } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/my-bookings", label: "My Bookings" },
  { href: "/admin", label: "Admin" },
];

function NavbarContent() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ pathname, open: false });
  const open = menuState.pathname === pathname && menuState.open;

  return (
    <header className="absolute inset-x-0 top-0 z-30 bg-white shadow-sm">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8"
      >
        {/* ডেস্কটপ: বামে মেনু লিংক */}
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "flex min-h-11 items-center text-sm font-medium text-slate-700 transition-colors hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2",
                  pathname === link.href && "text-cyan-600",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* লোগো: মোবাইলে বামে, ডেস্কটপে মাঝখানে */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2 md:col-start-2"
        >
          Wanderlust
        </Link>

        {/* ডেস্কটপ: ডানে প্রোফাইল, লগইন, সাইন আপ */}
        <div className="hidden items-center justify-end gap-4 md:col-start-3 md:flex">
          <Link
            href="/profile"
            className="flex min-h-11 items-center gap-1 text-sm font-medium text-slate-700 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2"
          >
            <User className="size-3.5" />
            Profile
          </Link>
          <Button
            render={<Link href="/login" />}
            variant="ghost"
            className="min-h-11 text-sm"
          >
            Login
          </Button>
          <Button
            render={<Link href="/signup" />}
            variant="ghost"
            className="min-h-11 text-sm"
          >
            Sign Up
          </Button>
        </div>

        {/* মোবাইল: হ্যামবার্গার বাটন + পাশ থেকে খোলা মেনু */}
        <Sheet
          open={open}
          onOpenChange={(nextOpen) =>
            setMenuState({ pathname, open: nextOpen })
          }
        >
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-11 md:hidden"
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-6 text-slate-800" />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[80%] max-w-sm p-0"
            showCloseButton={false}
          >
            <SheetClose
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-3 top-3 size-11"
                  aria-label="Close menu"
                />
              }
            >
              <X className="size-5" />
            </SheetClose>
            <SheetHeader className="border-b px-6 py-5 text-left">
              <SheetTitle className="text-2xl font-bold text-cyan-600">
                Wanderlust
              </SheetTitle>
              <SheetDescription className="sr-only">
                Main site navigation
              </SheetDescription>
            </SheetHeader>

            <ul className="flex flex-col px-3 py-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block rounded-md px-3 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-cyan-50 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-inset",
                      pathname === link.href && "bg-cyan-50 text-cyan-600",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 rounded-md px-3 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-cyan-50 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-inset"
                >
                  <User className="size-4" />
                  Profile
                </Link>
              </li>
            </ul>

            <div className="mt-auto flex flex-col gap-3 border-t px-6 py-5">
              <Button
                render={<Link href="/login" />}
                variant="outline"
                className="h-11 border-cyan-600 text-cyan-600 hover:bg-cyan-50 hover:text-cyan-700"
              >
                Login
              </Button>
              <Button
                render={<Link href="/signup" />}
                className="h-11 bg-cyan-600 hover:bg-cyan-700"
              >
                Sign Up
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={null}>
      <NavbarContent />
    </Suspense>
  );
}
