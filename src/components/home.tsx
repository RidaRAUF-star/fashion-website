import Navigation from "./Navigation";
import Hero from "./Hero";
import Collection2025 from "./Collection2025";
import FeaturedProducts from "./FeaturedProducts";
import Newsletter from "./Newsletter";
import Footer from "./Footer";

function Home() {
  const handleSearch = (query: string) => {
    console.log("Searching for:", query);
    // Implement search logic here
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation onSearch={handleSearch} />
      <Hero />
      <Collection2025 />
      <FeaturedProducts />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default Home;