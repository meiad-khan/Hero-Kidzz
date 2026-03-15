import React from 'react';
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton';

const loading = () => {
  return (
    <div>
      <div className="h-10 w-50 mx-auto animate-pulse bg-gray-300 rounded-xl"></div>
      <div className="grid md:grid-cols-3 gap-4 mt-10">
        {[...Array(9)].map((_, index) => (
          <ProductCardSkeleton key={index}></ProductCardSkeleton>
        ))}
      </div>
    </div>
  );
};

export default loading;