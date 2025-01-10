"use client";

import { addToCart } from "@/lib/features/cart/cartSlice";
import { useAppDispatch } from "@/lib/hooks";
import axios from "axios";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState, useEffect } from "react";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [brand, setBrand] = useState({});
  const [category, setCategory] = useState({});
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    if (quantity < 1) return;
    const productWithQuantity = { ...product, quantity };
    dispatch(addToCart(productWithQuantity));
  };

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => Math.max(prev - 1, 1));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/products/product-details/${id}`
        );
        const productData = response.data.product;
        setProduct(productData);
        setBrand(productData.brand);
        setCategory(productData.category);
        setSelectedImage(productData.images?.[0] || "/placeholder-image.png");
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [id]);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      if (!category.id) return;
      try {
        const response = await axios.get(
          `http://localhost:3000/api/products/list-products?categoryId=${category.id}&limit=5`
        );
        setRelatedProducts(response.data.products || []);
      } catch (error) {
        console.error("Error fetching related products:", error);
      }
    };
    fetchRelatedProducts();
  }, [category.id]);

  const discountedPrice = product.price * (1 - (product.discount || 0) / 100);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b py-4">
        <nav
          aria-label="breadcrumb"
          className="px-6 mx-auto max-w-7xl flex items-center space-x-2 text-gray-600"
        >
          <Link href="/" className="hover:text-black font-medium">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-bold">Product Details</span>
        </nav>
      </div>

      {/* Product Main Section */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-center max-w-7xl mx-auto gap-12 p-6">
        {/* Product Image */}
        <div className="px-4 flex flex-col items-center w-full lg:w-1/2">
          <div className="w-full">
            <Image
              src={selectedImage || "/placeholder-image.png"}
              alt={`Image of ${product.title || "product"}`}
              width={0}
              height={0}
              sizes="100vw"
              className="object-contain rounded-lg w-full"
            />
          </div>
          <div className="mt-4 grid grid-cols-6 gap-4">
            {product.images?.map((image, index) => (
              <Image
                key={index}
                src={image}
                alt={`Thumbnail ${index + 1}`}
                width={90}
                height={100}
                onClick={() => setSelectedImage(image)}
                className={`cursor-pointer rounded-lg transition-transform ${
                  selectedImage === image
                    ? "border-2 border-yellow-500 scale-110"
                    : "hover:scale-105"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col px-4 space-y-6 w-full lg:w-1/2">
          <h1 className="text-4xl font-bold tracking-tight">{product.title}</h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center space-x-4">
            <strong className="text-4xl text-green-600">
              {discountedPrice.toFixed(2)} Dhs
            </strong>
            {product.discount > 0 && (
              <del className="text-lg text-gray-400">
                {product.price.toFixed(2)} Dhs
              </del>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleDecrement}
              className="p-2 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full"
            >
              <Minus />
            </button>
            <span className="text-lg font-medium">{quantity}</span>
            <button
              onClick={handleIncrement}
              className="p-2 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full"
            >
              <Plus />
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((related) => (
            <div
              key={related.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <Image
                src={related.images?.[0] || "/placeholder-image.png"}
                alt={related.title}
                width={200}
                height={200}
                className="rounded-lg object-cover"
              />
              <Link
                href={`/product-details/${related.id}`}
                className="block mt-2 text-lg font-semibold text-gray-800 hover:underline line-clamp-1"
              >
                {related.title}
              </Link>
              <p className="mt-1 text-gray-500">
                {related.price.toFixed(2)} Dhs
              </p>
              <button
                onClick={() => handleAddRelatedToCart(related)}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
