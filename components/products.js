"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useAppDispatch } from "@/lib/hooks";
import { addToCart } from "@/lib/features/cart/cartSlice";

export const Products = ({ products, title }) => {
  const dispatch = useAppDispatch();

  const handleAddToCart = (product) => {
    const productWithQuantity = {
      ...product,
      quantity: 1,
    };
    dispatch(addToCart(productWithQuantity));
  };

  // Split products into two rows
  const firstRow = products.slice(0, 3);
  const secondRow = products.slice(3, 6);

  return (
    <section className="px-4 py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-screen-xl">
        <div className="flex items-center justify-center pb-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-5xl text-gray-800">
              {title}
            </h1>
            <p className="mt-4 text-gray-600">
              Discover the best skateboarding gear from stores around the world
            </p>
          </div>
        </div>

        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {firstRow.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col border rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {product.discount > 0 && (
                <div className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded-full">
                  {product.discount}% OFF
                </div>
              )}
              <div className="aspect-square relative mb-4">
                <Image
                  src={
                    product.images && product.images.length > 0
                      ? product.images[0]
                      : "/placeholder-image.png"
                  }
                  alt={product.title || "Product Image"}
                  className="w-full h-full object-contain rounded-lg"
                  width={250}
                  height={250}
                />
                <button
                  onClick={() => handleAddToCart(product)}
                  className="absolute bottom-2 right-2 bg-black hover:bg-black/80 text-white text-sm font-semibold p-3 rounded-full transition-opacity duration-300"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
              <hr className="my-2" />
              <div className="space-y-2">
                <div className="text-sm text-gray-500">
                  {product.category.title}
                </div>
                <Link
                  href={`/product-details/${product.title}`}
                  className="text-lg line-clamp-1 font-semibold text-gray-800 hover:underline"
                >
                  {product.title}
                </Link>
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-gray-800">
                    {(
                      product.price *
                      (1 - product.discount / 100)
                    ).toFixed(2)} Dhs
                  </span>
                  {product.discount > 0 && (
                    <span className="text-sm line-through text-red-500">
                      {product.price.toFixed(2)} Dhs
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {secondRow.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col border rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {product.discount > 0 && (
                <div className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded-full">
                  {product.discount}% OFF
                </div>
              )}
              <div className="aspect-square relative mb-4">
                <Image
                  src={
                    product.images && product.images.length > 0
                      ? product.images[0]
                      : "/placeholder-image.png"
                  }
                  alt={product.title || "Product Image"}
                  className="w-full h-full object-contain rounded-lg"
                  width={250}
                  height={250}
                />
                <button
                  onClick={() => handleAddToCart(product)}
                  className="absolute bottom-2 right-2 bg-black hover:bg-black/80 text-white text-sm font-semibold p-3 rounded-full transition-opacity duration-300"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
              <hr className="my-2" />
              <div className="space-y-2">
                <div className="text-sm text-gray-500">
                  {product.category.title}
                </div>
                <Link
                  href={`/product-details/${product.title}`}
                  className="text-lg line-clamp-1 font-semibold text-gray-800 hover:underline"
                >
                  {product.title}
                </Link>
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-gray-800">
                    {(
                      product.price *
                      (1 - product.discount / 100)
                    ).toFixed(2)} Dhs
                  </span>
                  {product.discount > 0 && (
                    <span className="text-sm line-through text-red-500">
                      {product.price.toFixed(2)} Dhs
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
