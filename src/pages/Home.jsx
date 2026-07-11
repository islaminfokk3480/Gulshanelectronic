import Hero from '../components/home/Hero';
import BrandTicker from '../components/home/BrandTicker';
import FeaturedCategories from '../components/home/FeaturedCategories';
import ProductsShowcase from '../components/home/ProductsShowcase';
import OffersSlider from '../components/home/OffersSlider';
import WhyChooseUs from '../components/home/WhyChooseUs';
import StatsSection from '../components/home/StatsSection';
import Testimonials from '../components/home/Testimonials';
import StoreGallery from '../components/home/StoreGallery';
import MapSection from '../components/home/MapSection';
import Newsletter from '../components/home/Newsletter';
import PageWrapper from '../components/shared/PageWrapper';

export default function Home() {
  return (
    <PageWrapper>
      <main>
        <Hero />
        <BrandTicker />
        <FeaturedCategories />
        <ProductsShowcase />
        <StatsSection />
        <OffersSlider />
        <WhyChooseUs />
        <Testimonials />
        <StoreGallery />
        <MapSection />
        <Newsletter />
      </main>
    </PageWrapper>
  );
}
