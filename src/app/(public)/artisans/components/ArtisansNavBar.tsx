import Link from "next/link";
import Image from "next/image";

export default function ArtisansNavBar() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="w-full px-6 lg:px-10 py-3 flex items-center gap-6">

        {/* Logo icon + "Siana Pro" — icon and text inside one Link, tight gap */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/artisan_logo.png"
            alt="Siana Pro"
            width={44}
            height={44}
            className="w-11 h-11 rounded-2xl"
            priority
          />
          <div className="flex flex-col leading-none gap-0.5">
            <span className="text-base font-extrabold text-[#111827] leading-none">Siana</span>
            <span className="text-base font-extrabold text-[#111827] leading-none">Pro</span>
          </div>
        </Link>

        {/* Search bar */}
        <form className="flex items-center w-64 bg-[#f7f8fa] border border-[#e5e7eb] rounded-xl px-3 py-2">
          <svg className="w-5 h-5 text-[#9ca3af] mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" strokeWidth="2" />
            <path strokeWidth="2" d="M21 21l-2-2" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher un service..."
            className="bg-transparent outline-none text-sm text-gray-400 flex-1 placeholder:text-gray-400"
          />
        </form>

        <div className="flex-1" />

        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors whitespace-nowrap">
            Accueil
          </Link>
          <Link href="/artisans" className="text-sm font-bold text-gray-900 whitespace-nowrap">
            Artisans
          </Link>
          <Link href="/projects" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors whitespace-nowrap">
            Projets
          </Link>
        </nav>

        <div className="w-px h-6 bg-gray-200" />

        <button className="flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </button>

        <Link href="/login" className="bg-[#1656e4] hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap">
          Se connecter
        </Link>
      </div>
    </header>
  );
}