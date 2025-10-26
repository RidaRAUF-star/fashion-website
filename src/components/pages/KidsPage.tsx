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

const kidsProducts: Product[] = [
  {
    id: 1,
    name: "Kids T-Shirt",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    category: "Kids",
  },
  {
    id: 2,
    name: "Girls Dress",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
    category: "Kids",
  },
  {
    id: 3,
    name: "Boys Jeans",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80",
    category: "Kids",
  },
  {
    id: 4,
    name: "Kids Sneakers",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&q=80",
    category: "Kids",
  },
  {
    id: 5,
    name: "Baby Romper",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
    category: "Kids",
  },
  {
    id: 6,
    name: "Kids Jacket",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80",
    category: "Kids",
  },
  {
    id: 7,
    name: "Girls Skirt",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
    category: "Kids",
  },
  {
    id: 8,
    name: "Boys Hoodie",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    category: "Kids",
  },
];

export default function KidsPage() {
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
          <h1 className="text-5xl font-bold mb-4">Kids Collection</h1>
          <p className="text-gray-600 text-lg">
            Fun and comfortable fashion for your little ones
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kidsProducts.map((product) => (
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
                    High-quality kids' item designed for comfort and style.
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
