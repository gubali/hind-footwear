'use client';

import { Search, Filter } from 'lucide-react';
import { FilterState } from '@/types/product';

interface FilterProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const categories = ['All', 'Sneakers', 'Formal', 'Boots', 'Casual', 'Sports'];

export default function ProductFilter({ filters, setFilters }: FilterProps) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-6">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <Filter className="w-4 h-4 text-indigo-600" />
        <h2 className="font-bold text-slate-900">Filter Inventory</h2>
      </div>

      {/* Search Input */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">Search</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Model, style, or name..."
            value={filters.search}
            onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Category Select */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">Category</label>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilters((prev) => ({ ...prev, category: cat }))}
              className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
                filters.category === cat
                  ? 'bg-indigo-50 text-indigo-600 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Max Price / Unit</label>
          <span className="text-sm font-semibold text-indigo-600">${filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={filters.maxPrice}
          onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
          className="w-full accent-indigo-600"
        />
      </div>
    </div>
  );
}
