import React from 'react'
import HeroSection from '@/components/home/HeroSection'
import AboutSection from '@/components/home/AboutUS'
import CategorySection from '@/components/home/CategoriesSection'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import CustomSynthesis from '@/components/home/CustomSynthesis'
import Testimonial from '@/reusableComponents/TestimonialSection'
import ReconstitutionCalculator from '@/reusableComponents/ReconstitutionCalculator'
const Home = () => {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <CategorySection />
      <WhyChooseUs/>
      <CustomSynthesis/>
      <Testimonial/>
      {/* <ReconstitutionCalculator/> */}
    </div>
  )
}

export default Home
