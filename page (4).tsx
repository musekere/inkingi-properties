import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import LatestListings from "@/components/home/LatestListings";
import Categories from "@/components/home/Categories";
import FeaturedLocations from "@/components/home/FeaturedLocations";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import AgentsPreview from "@/components/home/AgentsPreview";
import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <Categories />
      <LatestListings />
      <FeaturedLocations />
      <WhyChooseUs />
      <Testimonials />
      <AgentsPreview />
      <BlogPreview />
      <CTA />
    </>
  );
}
