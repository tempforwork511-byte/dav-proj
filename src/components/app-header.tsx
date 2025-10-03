"use client"
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Download } from 'lucide-react';
import { Logo } from '@/components/logo';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { AppSidebarContent } from './app-sidebar';

const navLinks = [
  { href: '/', label: 'Dashboard' },
  { href: '/compare', label: 'Compare' },
  { href: '/forecasts', label: 'Forecasts' },
];

export function AppHeader() {
  const pathname = usePathname();

  const navItems = (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className={cn(
            "text-muted-foreground transition-colors hover:text-foreground",
            pathname === link.href && "text-foreground font-semibold"
          )}
        >
          {link.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
       <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="lg:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-[280px]">
          <div className="flex h-14 items-center border-b px-6">
            <Logo />
          </div>
          <AppSidebarContent />
        </SheetContent>
      </Sheet>

      <nav className="hidden flex-col gap-6 text-lg font-medium lg:flex lg:flex-row lg:items-center lg:gap-5 lg:text-sm">
        {navItems}
      </nav>

      <div className="ml-auto flex items-center gap-4">
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </Button>
      </div>
    </header>
  );
}
