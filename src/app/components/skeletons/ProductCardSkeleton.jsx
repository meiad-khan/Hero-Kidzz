const ProductCardSkeleton = () => {
  return (
    <div className="card bg-base-100 shadow-md border animate-pulse">
      {/* Image */}
      <div className="p-4">
        <div className="h-48 w-full bg-gray-300 rounded-xl"></div>
      </div>

      <div className="card-body pt-0 space-y-2">
        {/* Title */}
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>

        {/* Rating */}
        <div className="h-3 bg-gray-300 rounded w-24"></div>

        {/* Sold */}
        <div className="h-3 bg-gray-300 rounded w-20"></div>

        {/* Price */}
        <div className="h-5 bg-gray-300 rounded w-28"></div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-3">
          <div className="h-9 bg-gray-300 rounded"></div>
          <div className="h-9 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
