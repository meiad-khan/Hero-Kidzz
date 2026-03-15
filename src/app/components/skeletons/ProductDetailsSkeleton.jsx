const ProductDetailsSkeleton = () => {
  return (
    <div className="max-w-6xl mx-auto p-4 animate-pulse">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="bg-gray-300 h-[400px] rounded-xl"></div>

        {/* Info */}
        <div className="space-y-4">
          <div className="h-8 bg-gray-300 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>

          <div className="h-4 bg-gray-300 rounded w-40"></div>

          <div className="h-8 bg-gray-300 rounded w-32"></div>

          <div className="flex gap-3">
            <div className="h-10 w-32 bg-gray-300 rounded"></div>
            <div className="h-10 w-32 bg-gray-300 rounded"></div>
          </div>

          <div className="space-y-2 pt-4">
            <div className="h-4 bg-gray-300 rounded w-40"></div>
            <div className="h-4 bg-gray-300 rounded w-60"></div>
            <div className="h-4 bg-gray-300 rounded w-52"></div>
            <div className="h-4 bg-gray-300 rounded w-48"></div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-10 space-y-3">
        <div className="h-6 bg-gray-300 w-40 rounded"></div>
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      </div>

      {/* QNA */}
      <div className="mt-10 space-y-4">
        <div className="h-6 bg-gray-300 w-48 rounded"></div>

        <div className="h-16 bg-gray-300 rounded"></div>
        <div className="h-16 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;
