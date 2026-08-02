// app/page.tsx
import HomeBanner from "@/components/home/HomeBanner";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CallToAction from "@/components/home/CallToAction";

// CHANGE: Replace 'Headset' with 'Headphones'
import { ShieldCheck, Truck, Percent, Headphones } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      <HomeBanner />

      {/* Trust Badges */}
      <section className="bg-white border-y border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Freight Shipping
                </h4>
                <p className="text-xs text-slate-500">
                  Visit Our Shop or Get Local Delivery
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Verified Quality
                </h4>
                <p className="text-xs text-slate-500">
                  Direct factory inspection
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <Percent className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Tiered Pricing
                </h4>
                <p className="text-xs text-slate-500">
                  Higher volume, higher margin
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                {/* CHANGE: Use Headphones instead of Headset */}
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Dedicated Account Manager
                </h4>
                <p className="text-xs text-slate-500">24/7 B2B order help</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts />
      <CallToAction />
    </div>
  );
}
