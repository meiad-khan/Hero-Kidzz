"use client";

import Link from "next/link";
import { FaStar, FaShoppingCart, FaHeart, FaEye } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const { _id, title, image, price, discount, ratings, reviews, sold } =
    product || {};
  //console.log({ _id });

  const discountPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition duration-300 border">
      {/* Image */}
      <figure className="relative p-4 hover:scale-105 duration-700">
        <img
          src={image}
          alt={title}
          className="rounded-xl object-cover h-48 w-full"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="badge badge-error absolute top-3 left-3">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button className="absolute top-3 right-3 btn btn-circle btn-sm bg-white">
          <FaHeart className="text-gray-500" />
        </button>
      </figure>

      {/* Content */}
      <div className="card-body pt-0">
        {/* Title */}
        <h2 className="card-title text-base line-clamp-2">{title}</h2>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm">
          <FaStar className="text-yellow-400" />
          <span>{ratings}</span>
          <span className="text-gray-400">({reviews})</span>
        </div>

        {/* Sold */}
        <p className="text-xs text-gray-500">{sold} sold</p>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            ৳{discountPrice}
          </span>

          {discount > 0 && (
            <span className="line-through text-sm text-gray-400">৳{price}</span>
          )}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-3">
          <Link href={`/product/${_id}`} className="btn btn-outline btn-sm">
            <FaEye />
            Details
          </Link>

          <button className="btn btn-primary btn-sm">
            <FaShoppingCart />
            Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
