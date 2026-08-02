"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, PhoneCall } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Products", href: "javascript:void(0)" },
  { name: "About Us", href: "javascript:void(0)" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p>
            Bulk Orders & B2B Inquiries Only | Minimum Order Quantity: 50 Pairs
          </p>
          <div className="hidden sm:flex items-center space-x-4">
            <span className="flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" /> +91 8299765282
            </span>
            <span>sales.hindfootwear@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
        aria-label="Global"
      >
        <Link href="/" className="flex items-center gap-2">
          <div className="flex flex-col leading-tight">
            <h1 className="text-3xl font-extrabold tracking-tight">
              <span className="text-slate-900">Hind</span>{" "}
              <span className="text-indigo-600">Footwear</span>
            </h1>
            <span className="ml-14 mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
              HAR KADAM KA SAATHI
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-indigo-600"
                    : "text-slate-600 hover:text-indigo-600"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="javascript:void(0)"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Browse Wholesale Catalog
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-slate-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 h-6" />
            ) : (
              <Menu className="h-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-md px-3 py-2 text-base font-medium ${
                pathname === item.href
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center rounded-lg bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow-sm hover:bg-indigo-500"
          >
            Browse Wholesale Catalog
          </Link>
        </div>
      )}
    </header>
  );
}
