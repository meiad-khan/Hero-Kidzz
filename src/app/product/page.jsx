import { getProducts } from "@/actions/server/product";
import React from "react";
import ProductCard from "../components/cards/ProductCard";

const Products = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const products = await getProducts();

  //console.log(products);

  return (
    <div>
      <h2 className="text-4xl text-center font-bold">All Products</h2>

      <div className="grid md:grid-cols-3 gap-4">
        {products?.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
