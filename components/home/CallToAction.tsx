import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-indigo-600 my-12 mb-0 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Ready to Expand Your Retail Inventory?
        </h2>
        <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">
          Contact our wholesale distribution team today for custom volume
          discount quotes and sample shipments.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="javascript:void(0)"
            className="rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-indigo-600 shadow-md hover:bg-slate-100 transition-colors"
          >
            Request Custom Quotation
          </Link>
        </div>
      </div>
    </section>
  );
}
