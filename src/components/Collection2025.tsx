import { Button } from "./ui/button";
import { Card } from "./ui/card";

export default function Collection2025() {
  const collections = [
    {
      id: 1,
      title: "Urban Elegance",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      description: "Modern sophistication meets street style",
    },
    {
      id: 2,
      title: "Minimalist Chic",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      description: "Clean lines and timeless designs",
    },
    {
      id: 3,
      title: "Bold & Vibrant",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
      description: "Make a statement with color",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Collection 2025
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Step into the future of fashion with our exclusive 2025 collection
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {collections.map((collection) => (
            <Card
              key={collection.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-sm text-gray-200">{collection.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-black text-white hover:bg-gray-800 text-lg px-12 py-6 h-auto"
          >
            Explore Collection 2025
          </Button>
        </div>
      </div>
    </section>
  );
}
