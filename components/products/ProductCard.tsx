import Image from "next/image";
import Link from "next/link";
import { Star, Package } from "lucide-react";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
            {product.category}
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold mb-1">
            <Star className="w-3.5 h-3.5 fill-amber-500" />
            <span>{product.rating}</span>
          </div>
          <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
            {product.name}
          </h3>

          <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
            <Package className="w-4 h-4 text-slate-400" />
            <span>
              MOQ: <strong>{product.minOrderQuantity} pairs</strong>
            </span>
          </div>
        </div>
      </div>
      <div
        className="p-4 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between"
        style={{ display: "none" }}
      >
        <div>
          <span className="text-xs text-slate-400 block">Unit Bulk Price</span>
          <span className="text-lg font-extrabold text-indigo-600">
            {product.price.toFixed(2)}
          </span>
        </div>
        <Link
          href={`/contact?product=${encodeURIComponent(product.name)}`}
          className="text-xs bg-slate-900 hover:bg-indigo-600 text-white font-medium px-3 py-2 rounded-md transition-colors"
        >
          Inquire Bulk
        </Link>
      </div>
    </div>
  );
}
