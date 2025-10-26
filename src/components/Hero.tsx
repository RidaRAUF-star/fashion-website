import { Button } from "./ui/button";

export default function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] bg-gray-100 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80"
          alt="Seasonal Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            Collection 2025
          </h2>
          <p className="text-xl md:text-2xl text-white mb-8">
            The future of fashion starts here
          </p>
          <Button
            size="lg"
            className="bg-white text-black hover:bg-gray-100 text-lg px-8 py-6 h-auto"
          >
            Shop Now
          </Button>
        </div>
      </div>
    </section>
  );
}