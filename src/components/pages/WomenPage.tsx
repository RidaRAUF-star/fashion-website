import { useState } from "react";
import { ShoppingCart, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import Navigation from "../Navigation";
import Footer from "../Footer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const womenProducts: Product[] = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    category: "Women",
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    category: "Women",
  },
  {
    id: 3,
    name: "Summer Dress",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    category: "Women",
  },
  {
    id: 4,
    name: "Floral Maxi Dress",
    price: 169.99,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
    category: "Women",
  },
  {
    id: 5,
    name: "Leather Boots",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
    category: "Women",
  },
  {
    id: 6,
    name: "Silk Blouse",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1564257577-d18b5b6c4b3d?w=600&q=80",
    category: "Women",
  },
  {
    id: 7,
    name: "High Waist Jeans",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    category: "Women",
  },
  {
    id: 8,
    name: "Elegant Heels",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
    category: "Women",
  },
];

export default function WomenPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const handleAddToCart = (product: Product) => {
    console.log("Added to cart:", product);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Women's Collection</h1>
          <p className="text-gray-600 text-lg">
            Explore our latest women's fashion trends
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {womenProducts.map((product) => (
            <Card
              key={product.id}
              className="group relative overflow-hidden cursor-pointer border-0 shadow-md hover:shadow-xl transition-shadow duration-300"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                <div
                  className={`absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center gap-3 transition-opacity duration-300 ${
                    hoveredId === product.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Button
                    size="icon"
                    variant="secondary"
                    className="rounded-full"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <Eye className="h-5 w-5" />
                  </Button>
                  <Button
                    size="icon"
                    className="rounded-full bg-black hover:bg-gray-800"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                  {product.category}
                </p>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-xl font-bold">${product.price}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog
        open={selectedProduct !== null}
        onOpenChange={() => setSelectedProduct(null)}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
                    {selectedProduct.category}
                  </p>
                  <h3 className="text-2xl font-bold mb-4">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-3xl font-bold mb-6">
                    ${selectedProduct.price}
                  </p>
                  <p className="text-gray-600 mb-6">
                    Premium quality women's item crafted with attention to detail.
                  </p>
                </div>
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    handleAddToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
