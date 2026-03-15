
import { getSingleProduct } from "@/actions/server/product";
import { FaStar, FaShoppingCart } from "react-icons/fa";

const ProductDetails = async ({ params }) => {
  const {slug} = await params;
  const product = await getSingleProduct(slug);
  const {
    title,
    bangla,
    image,
    price,
    discount,
    ratings,
    reviews,
    sold,
    description,
    info,
    qna,
  } = product || {};
  // console.log({ product });

  const discountPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="bg-base-200 rounded-xl p-6">
          <img
            src={image}
            alt={title}
            className="rounded-xl w-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-gray-500">{bangla}</p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-400" />
            <span>{ratings}</span>
            <span className="text-gray-400">({reviews} reviews)</span>
            <span className="text-gray-400">• {sold} sold</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">
              ৳{discountPrice}
            </span>

            {discount > 0 && (
              <span className="line-through text-gray-400">৳{price}</span>
            )}

            {discount > 0 && (
              <span className="badge badge-error">-{discount}%</span>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button className="btn btn-primary">
              <FaShoppingCart />
              Add to Cart
            </button>
            <button className="btn btn-outline">Buy Now</button>
          </div>

          {/* Features */}
          <div className="pt-4">
            <h3 className="font-semibold text-lg mb-2">Key Features</h3>

            <ul className="list-disc pl-5 space-y-1">
              {info?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-3">Product Description</h2>

        <p className="text-gray-700 whitespace-pre-line">{description}</p>
      </div>

      {/* QNA */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Questions & Answers</h2>

        <div className="space-y-4">
          {qna?.map((item, i) => (
            <div key={i} className="bg-base-200 p-4 rounded-lg">
              <p className="font-semibold">Q: {item.question}</p>
              <p className="text-gray-600 mt-1">A: {item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
