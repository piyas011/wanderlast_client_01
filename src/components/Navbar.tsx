"use client";

import { useState } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, User, X } from "lucide-react";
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
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const links = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/my-bookings", label: "My Bookings" },
  { href: "/admin", label: "Admin" },
];

const authLink = (
  <>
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
  </>
);
const authLinkPhone = (
  <>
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
  </>
);

function NavbarContent() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ pathname, open: false });
  const open = menuState.pathname === pathname && menuState.open;

  const { data: session } = authClient.useSession();
  const user = session?.user;
  console.log(user);

  const handleSignOut = () => {
    authClient.signOut();
  };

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
          {user ? (
            <>
              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      variant="ghost"
                      className="group h-auto rounded-full p-1.5 hover:bg-muted"
                    >
                      <Avatar className="size-9 border-2 border-background ring-2 ring-border transition-all group-hover:ring-primary">
                        <AvatarImage
                          src={
                            user.image ||
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO4VaGA2WA1QojdNL2pdtSvthLhx49g-sHZZAZP7alCg&s=10"
                          }
                          alt={user.name || "User"}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>

                      <ChevronDown className="ml-1 size-4 text-muted-foreground transition-transform group-hover:text-foreground" />
                    </Button>
                  }
                />
                <PopoverContent align="start">
                  <PopoverHeader>
                    <PopoverTitle>{user?.name}</PopoverTitle>
                    <PopoverDescription>{user?.email}</PopoverDescription>
                    {/* <Button
                      className="mt-2 bg-green-200 text-black hover:text-w cursor-pointer"
                      variant="default"
                    >
                      <Link href="/profile">Profile</Link>
                    </Button> */}
                    <Link href="/profile">
                      <Button
                        variant="default"
                        className="mt-2 w-full bg-green-200 text-black hover:text-w cursor-pointer"
                      >
                        Profile
                      </Button>
                    </Link>
                    <Button
                      onClick={handleSignOut}
                      className="mt-2"
                      variant="destructive"
                    >
                      Log Out
                    </Button>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
            </>
          ) : (
            <>
              <div>{authLink}</div>
            </>
          )}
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
              {user ? (
                <>
                  <Avatar>
                    <AvatarImage
                      src="https://github.com/shadcn.png"
                      alt="@shadcn"
                      className="grayscale"
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </>
              ) : (
                <>{authLinkPhone}</>
              )}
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
