'use client';

import { useState, useMemo } from 'react';
import ProductGrid from '@/components/products/ProductGrid';
import ProductFilter from '@/components/products/ProductFilter';
import Pagination from '@/components/products/Pagination';
import { Product, FilterState } from '@/types/product';

const mockProducts: Product[] = [
  { id: '1', name: 'AirFlex Performance Runner', category: 'Sneakers', price: 32.5, minOrderQuantity: 50, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop', rating: 4.8 },
  { id: '2', name: 'Oxford Royal Leather', category: 'Formal', price: 48.0, minOrderQuantity: 30, image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800&auto=format&fit=crop', rating: 4.9 },
  { id: '3', name: 'TrailTrek Waterproof Boot', category: 'Boots', price: 55.0, minOrderQuantity: 20, image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop', rating: 4.7 },
  { id: '4', name: 'Urban Canvas Slip-On', category: 'Casual', price: 18.0, minOrderQuantity: 100, image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop', rating: 4.5 },
  { id: '5', name: 'ProCourt Basketball High-Top', category: 'Sports', price: 42.0, minOrderQuantity: 40, image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop', rating: 4.6 },
  { id: '6', name: 'Monk Strap Classic Brogue', category: 'Formal', price: 50.0, minOrderQuantity: 25, image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=800&auto=format&fit=crop', rating: 4.8 },
];

export default function ProductsPage() {
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    search: '',
    maxPrice: 100,
    sortBy: 'popular',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredProducts = useMemo(() => {
    return mockProducts
      .filter((p) => {
        const matchesCategory = filters.category === 'All' || p.category === filters.category;
        const matchesSearch = p.name.toLowerCase().includes(filters.search.toLowerCase());
        const matchesPrice = p.price <= filters.maxPrice;
        return matchesCategory && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'price-asc') return a.price - b.price;
        if (filters.sortBy === 'price-desc') return b.price - a.price;
        return b.rating - a.rating;
      });
  }, [filters]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const displayedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Wholesale Footwear Catalog</h1>
        <p className="text-slate-500 mt-1">Browse active stock ready for bulk allocation and dispatch.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filter */}
        <aside className="lg:col-span-1">
          <ProductFilter filters={filters} setFilters={setFilters} />
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          <ProductGrid products={displayedProducts} />
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
