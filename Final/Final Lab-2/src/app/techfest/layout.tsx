import Link from "next/link";

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/techfest" className="text-xl font-bold text-blue-700">
            AIUB Tech Fest
          </Link>

          <div className="flex gap-6 text-sm font-medium text-gray-700">
            <Link href="/techfest" className="hover:text-blue-600">
              Home
            </Link>
            <Link href="/techfest/events" className="hover:text-blue-600">
              Events
            </Link>
            <Link href="/techfest/register" className="hover:text-blue-600">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {children}

      <footer className="mt-16 border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        AIUB Tech Fest 2026
      </footer>
    </>
  );
}
