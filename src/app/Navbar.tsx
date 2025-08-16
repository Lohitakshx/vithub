import Link from "next/link";
import { FaSearch } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 border-b bg-white/80 backdrop-blur sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-2">
        {/* Logo Placeholder */}
        <span className="font-extrabold text-xl tracking-tight text-blue-600">
          Vithub
        </span>
      </div>
      <div className="flex items-center gap-6">
        <Link
          href="/"
          className="font-medium text-gray-700 hover:text-blue-600 transition"
        >
          Home
        </Link>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg">
          <FaSearch className="text-lg" />
          Search
        </button>
      </div>
    </nav>
  );
}
