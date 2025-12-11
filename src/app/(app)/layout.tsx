import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { student } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Bell,
  BookCopy,
  CalendarCheck,
  GraduationCap,
  Home,
  LogOut,
  Megaphone,
  Menu,
  School,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import NavLink from "./_components/nav-link";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const avatarImage = PlaceHolderImages.find((p) => p.id === student.avatarId);
  const studentInitials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  const navItems: { href: string; label: string; icon: LucideIcon }[] = [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/grades", icon: GraduationCap, label: "Grades" },
    { href: "/attendance", icon: CalendarCheck, label: "Attendance" },
    { href: "/announcements", icon: Megaphone, label: "Announcements" },
    { href: "/subjects", icon: BookCopy, label: "Subjects" },
  ];

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 font-semibold font-headline"
            >
              <School className="h-6 w-6 text-primary" />
              <span className="">MyScholars SMP</span>
            </Link>
          </div>
          <nav className="flex-1 space-y-1 px-2 text-sm font-medium lg:px-4">
            {navItems.map(({ href, label, icon: Icon }) => (
              <NavLink key={href} href={href} label={label}>
                <Icon className="h-4 w-4" />
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-lg font-semibold font-headline mb-4"
                >
                  <School className="h-6 w-6 text-primary" />
                  <span>MyScholars SMP</span>
                </Link>
                {navItems.map(({ href, label, icon: Icon }) => (
                  <NavLink key={href} href={href} label={label} isMobile>
                    <Icon className="h-5 w-5" />
                  </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Can add a search bar here if needed */}
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={avatarImage?.imageUrl} alt={student.name} />
                  <AvatarFallback>{studentInitials}</AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <Link href="/">
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
