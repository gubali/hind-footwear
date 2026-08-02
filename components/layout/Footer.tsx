import Link from "next/link";
import { ShoppingBag, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white">
                Hind Footwear
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Trusted wholesale footwear supplier offering branded shoes,
              sandals, and slippers at the best prices for retailers and
              shopkeepers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["Home", "Products", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  {item === "Home" || item === "Contact" ? (
                    <Link
                      href={item === "Home" ? "/" : "/contact"}
                      className="hover:text-indigo-400 transition-colors"
                    >
                      {item}
                    </Link>
                  ) : (
                    <span>{item}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Product Lines
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#" className="hover:text-indigo-400">
                  Athletic Sneakers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-indigo-400">
                  Formal Dress Shoes
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-indigo-400">
                  Heavy Duty Boots
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-indigo-400">
                  Casual Everyday
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Wholesale Support
            </h3>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <span>Harchanda Moarh, Jarwal, Uttar Pradesh 271904</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-indigo-400 shrink-0" />
              <span>+91 8299765282</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-indigo-400 shrink-0" />
              <span>sales.hindfootwear@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Hind Footwear. All rights
            reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-400">
              Terms of Supply
            </a>
            <a href="#" className="hover:text-slate-400">
              Shipping Policies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
