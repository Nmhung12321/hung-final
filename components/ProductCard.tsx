
import React from 'react';
import { Product } from '../types';
import { Button } from './Button';
import { ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-slate-200 border border-slate-100 flex flex-col h-full">
      {/* Image Container */}
      <div 
        className="relative h-64 w-full overflow-hidden bg-slate-50 cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Category Tag */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-500 border border-slate-100">
          {product.category}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-white text-slate-900 font-bold px-6 py-3 rounded-full shadow-xl border border-slate-100 transform translate-y-4 group-hover:translate-y-0 transition-transform flex items-center gap-2">
                <Eye className="w-4 h-4" /> View Details
            </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 
            className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 min-h-[3.5rem] cursor-pointer hover:text-brand-accent transition-colors leading-snug"
            onClick={() => onViewDetails(product)}
        >
            {product.name}
        </h3>
        <p className="text-xs text-slate-500 mb-6 flex-grow line-clamp-2 font-medium">{product.specs}</p>
        
        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
          <div className="flex flex-col">
             <span className="text-2xl font-extrabold text-slate-900">
                {product.price.toLocaleString('vi-VN')} <span className="text-sm font-bold">đ</span>
             </span>
          </div>
          <button 
            onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
            }}
            className="p-3 rounded-xl bg-slate-50 text-slate-900 hover:bg-brand-accent hover:text-white transition-all duration-300 border border-slate-100 hover:border-brand-accent"
            title="Add to cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
