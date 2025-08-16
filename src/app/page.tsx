import Image from "next/image";
import { FaSearch } from "react-icons/fa";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center gap-16">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center mt-12 mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-700 mb-4 tracking-tight">
          Welcome to Vithub
        </h1>
        <p className="text-lg sm:text-xl text-gray-700 mb-6">
          Your one-stop directory for subject-wise and professor-wise notes,
          PDFs, and resources. Effortlessly browse, search, and access all your
          academic materials in one place.
        </p>
        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search for subjects, professors, or materials..."
            className="w-full pl-6 pr-16 py-4 text-lg rounded-2xl border-2 border-gray-200 bg-white shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-colors shadow-md">
            <FaSearch className="text-xl" />
          </button>
        </div>
      </section>
      {/* Subjects Grid Placeholder */}
      <section className="w-full max-w-5xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Subjects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Placeholder subject cards */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow p-6 flex flex-col items-center border border-gray-100 hover:shadow-lg transition cursor-pointer min-h-[120px]"
            >
              <span className="text-lg font-semibold text-blue-700 mb-2">
                Subject {i + 1}
              </span>
              <span className="text-gray-500 text-sm">Professors: 3-5</span>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-400 mt-8">
          More subjects coming soon...
        </p>
      </section>
    </div>
  );
}
