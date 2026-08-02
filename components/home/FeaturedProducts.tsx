import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/types/product';

const featuredData: Product[] = [
  {
    id: '1',
    name: 'AirFlex Performance Runner',
    category: 'Sneakers',
    price: 32.5,
    minOrderQuantity: 50,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Oxford Royal Genuine Leather',
    category: 'Formal',
    price: 48.0,
    minOrderQuantity: 30,
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
  },
  {
    id: '3',
    name: 'TrailTrek Waterproof Boot',
    category: 'Boots',
    price: 55.0,
    minOrderQuantity: 20,
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Urban Canvas Slip-On',
    category: 'Casual',
    price: 18.0,
    minOrderQuantity: 100,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop',
    rating: 4.5,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Featured Bulk Collections</h2>
          <p className="text-slate-500 mt-2">Top-selling models with guaranteed high stock availability.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
