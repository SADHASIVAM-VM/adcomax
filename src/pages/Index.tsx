import React from 'react';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import Categories from '../components/sections/Categories';
import About from '../components/sections/About';
import Products from '../components/sections/Products';
import Industries from '../components/sections/Industries';
import Services from '../components/sections/Services';
import CtaBanner from '../components/sections/CtaBanner';
import Contact from '../components/sections/Contact';

interface IndexProps {
  selectedInterest?: string;
  onRequestDetails?: (productTitle: string) => void;
  onNavigateProducts?: (category?: string) => void;
}

export const Index: React.FC<IndexProps> = ({
  selectedInterest = '',
  onRequestDetails,
  onNavigateProducts,
}) => {
  const handleSelectCategory = (category: string) => {
    if (onNavigateProducts) {
      onNavigateProducts(category);
    }
  };

  return (
    <main className="flex-grow">
      <Hero />
      <Stats />
      <Categories onSelectCategory={handleSelectCategory} />
      <About />
      <Products
        onRequestDetails={onRequestDetails}
        onViewAllProducts={onNavigateProducts}
      />
      <Industries />
      <Services />
      <CtaBanner />
      <Contact initialInterest={selectedInterest} />
    </main>
  );
};

export default Index;
