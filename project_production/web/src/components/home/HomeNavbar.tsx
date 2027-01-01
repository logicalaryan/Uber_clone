import Link from "next/link";

export default function HomeNavbar() {
  return (
    <header className="w-full bg-black text-white">
      <nav
        aria-label="Home navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold tracking-tight text-white">
            RideApp
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium text-neutral-200">
            <Link href="/rider" className="hover:text-white">
              Ride
            </Link>
            <Link href="/driver" className="hover:text-white">
              Drive
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm font-medium">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-white hover:bg-neutral-800"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-white px-4 py-2 text-black hover:bg-neutral-200"
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}
