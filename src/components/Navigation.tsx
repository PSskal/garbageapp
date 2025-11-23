"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Lightbulb, Users, Trophy, Menu, X } from "lucide-react";

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const navItems = [
    { href: "/", label: "Mapa", icon: MapPin },
    { href: "/horarios", label: "Horarios", icon: Clock },
    { href: "/educacion", label: "Educación", icon: Lightbulb },
    { href: "/foro", label: "Foro", icon: Users },
    { href: "/incentivos", label: "Incentivos", icon: Trophy },
  ];

  return (
    <>
      {/* Header superior */}
      <nav className="sticky top-0 z-[100] w-full border-b bg-white/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex h-14 sm:h-16 items-center justify-between">
            <Link
              href="/"
              className="flex items-center space-x-1.5 sm:space-x-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-green-600 flex items-center justify-center">
                <span className="text-white font-bold text-base sm:text-lg">
                  🌱
                </span>
              </div>
              <span className="font-bold text-base sm:text-xl text-green-700 hidden xs:inline">
                EcoVecino
              </span>
              <span className="font-bold text-base sm:text-xl text-green-700 xs:hidden">
                EV
              </span>
            </Link>

            {/* Desktop menu */}
            <div className="hidden md:flex space-x-1 lg:space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive(item.href) ? "default" : "ghost"}
                      className="gap-1.5 text-sm"
                      size="sm"
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="h-9 w-9 p-0"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile dropdown menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 pt-2 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button
                      variant={isActive(item.href) ? "default" : "ghost"}
                      className="w-full justify-start gap-3 h-11 text-base"
                    >
                      <Icon className="h-5 w-5" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Bottom Navigation Bar for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-white border-t shadow-lg">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  active
                    ? "text-green-600 bg-green-50"
                    : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "stroke-[2.5]" : ""}`} />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
