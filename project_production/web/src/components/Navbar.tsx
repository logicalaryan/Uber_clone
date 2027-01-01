"use client";

import Link from "next/link";
import { useState } from "react";
import LogoutModal from "./LogoutModal";

export interface NavbarLink {
  label: string;
  href: string;
}

interface NavbarProps {
  role?: "rider" | "driver" | "admin";
  links?: NavbarLink[];
  onLogout?: () => void;
}

const ROLE_NAV_LINKS: Record<NonNullable<NavbarProps["role"]>, NavbarLink[]> = {
  rider: [
    { label: "Ride history", href: "/rider/history" },
    { label: "Profile", href: "/rider/profile" },
  ],
  driver: [
    { label: "Earnings", href: "/driver/earnings" },
    { label: "Profile", href: "/driver/profile" },
  ],
  admin: [
    { label: "Users", href: "/admin/users" },
    { label: "Drivers", href: "/admin/drivers" },
    { label: "Trips", href: "/admin/trips" },
  ],
};

export default function RideAppNavbar({
  role = "rider",
  links,
  onLogout,
}: NavbarProps) {
  const navLinks = links ?? ROLE_NAV_LINKS[role];
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const openLogoutPopup = () => setIsLogoutOpen(true);
  const closeLogoutPopup = () => setIsLogoutOpen(false);

  const confirmLogout = () => {
    setIsLogoutOpen(false);
    if (onLogout) {
      onLogout();
    } else {
      console.log("User confirmed logout");
    }
  };

  return (
    <>
      <header className="w-full bg-neutral-950 text-white">
        <nav
          aria-label="Main navigation"
          className="flex h-16 w-full items-center justify-between px-6"
        >
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-80"
          >
            RideApp
          </Link>

          <div className="flex items-center gap-2 text-sm font-medium text-neutral-100">
            {navLinks.map((link, index) => (
              <div key={link.href} className="flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-neutral-400">
                    ·
                  </span>
                )}
                <Link
                  href={link.href}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  {link.label}
                </Link>
              </div>
            ))}

            <span aria-hidden="true" className="text-neutral-400">
              ·
            </span>
            <button
              type="button"
              onClick={openLogoutPopup}
              className="transition-colors hover:text-white hover:underline underline-offset-4"
            >
              Log out
            </button>
          </div>
        </nav>
      </header>

      <LogoutModal
        isOpen={isLogoutOpen}
        onCancel={closeLogoutPopup}
        onConfirm={confirmLogout}
      />
    </>
  );
}
