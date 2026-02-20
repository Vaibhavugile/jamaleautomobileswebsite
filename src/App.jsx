import Navbar from "./components/header";
import HeroSection from "./components/HeroSection";
import ServicesGrid from "./components/ServicesGrid";
import WorkshopReels from "./components/WorkshopReels";
import WhyChooseUs from "./components/WhyChooseUs";
import FloatingSocials from "./components/FloatingSocials";
import BikeKits from "./components/Bikekits";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import GoogleReviews from "./components/GoogleReviews";
import WorkshopGallery from "./components/WorkshopGallery";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ServicesGrid />
      <BikeKits />
      <WorkshopReels/>
      <WhyChooseUs/>
      <FloatingSocials/>
            <WorkshopGallery/>

      <ContactUs/>
      <GoogleReviews/>
      <Footer/>
      
    </div>
  );
}

export default App;
