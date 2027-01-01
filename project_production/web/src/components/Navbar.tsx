"use client";

import Link from "next/link";
import { useState } from "react";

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

      {isLogoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-dialog-title"
          onClick={closeLogoutPopup}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2
              id="logout-dialog-title"
              className="text-2xl font-bold text-neutral-950"
            >
              Log out?
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Are you sure you want to sign out? You will need to log in again
              to book a ride.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={closeLogoutPopup}
                className="flex-1 rounded-lg border border-neutral-950 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmLogout}
                className="flex-1 rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
