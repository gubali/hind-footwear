import Image from "next/image";
import TeamSection from "@/components/about/TeamSection";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Hind Footwear - your trusted B2B footwear manufacturing and wholesale distribution partner.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
            Established 2012
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 mt-2">
            Empowering Retailers Worldwide with Premium Footwear Supply
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Hind Footwear is a business-to-business wholesale distributor. We
            bridge the gap between large-scale manufacturing facilities and
            independent or commercial footwear retailers.
          </p>
          <p className="mt-2 text-slate-600 leading-relaxed">
            By keeping tight quality controls and maintaining streamlined supply
            chains, we enable businesses to source high-margin inventory
            reliably.
          </p>
        </div>
        <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop"
            alt="Wholesale Warehouse Operations"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <TeamSection />
    </div>
  );
}
