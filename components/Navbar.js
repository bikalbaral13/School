"use client";
import { useState, useEffect } from "react";

export default function Navbar({ meta, nav }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled ? "bg-navy-900/95 backdrop-blur shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3 text-white">
          <img src={meta.logo} alt="" className="h-10 w-10" />
          <span className="font-serif text-lg sm:text-xl font-bold leading-tight">
            {meta.schoolName}
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/90 hover:text-gold-400 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#admissions"
          className="hidden lg:inline-flex btn-primary !py-2 !px-5"
        >
          Apply
        </a>
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white p-2"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6"/> : <path d="M4 7h16M4 12h16M4 17h16"/>}
          </svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-navy-900/95 backdrop-blur border-t border-white/10">
          <div className="container-x py-4 flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-white/90 hover:text-gold-400 py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
