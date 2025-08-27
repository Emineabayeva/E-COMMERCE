import React, { useState } from 'react';

const portfolioItems = [
  { category: 'Moisturizers', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/routine-photos-featured.jpg', title: 'Routine Photos', description: 'Moisturizers' },
  { category: 'Cosmetics', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/vegan-collection-featured.jpg', title: 'Vegan Collection', description: 'Cosmetics' },
  { category: 'Cleanser', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/happy-sink-featured.jpg', title: 'Happy Skin', description: 'Cleanser' },
  { category: 'Moisturizers', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/before-and-after-featured.jpg', title: 'Category 4', description: 'Moisturizers' },
  { category: 'Tonic', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/skicare-routine-featured.jpg', title: 'Category 5', description: 'Tonic' },
  { category: 'Cleanser', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/soft-skin-forever-featured.jpg', title: 'Category 6', description: 'Cleanser' },
  { category: 'Cosmetics', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/eyeshadow-palette-featured-image.jpg', title: 'Category 7', description: 'Cosmetics' },
  { category: 'Moisturizers', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/marias-collection-featured.jpg', title: 'Category 8', description: 'Moisturizers' },
  { category: 'Tonic', image: 'https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/all-skin-is-beautiful-featured.jpg', title: 'Category 9', description: 'Tonic' }, 
];

const PortfolioStandard = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filterItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const categories = ['all', 'Moisturizers', 'Tonic', 'Cosmetics', 'Cleanser'];

  return (
    <section className="py-14">
      <div className="container mx-auto px-4">
        <h4 className="text-3xl md:text-4xl font-semibold mb-6">Portfolio Standard</h4>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <p className="text-gray-600 text-lg md:text-xl">An online repository of readings, writings and other ephemera</p>
          <div className="flex flex-wrap gap-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`font-bold text-base md:text-lg ${selectedCategory === category ? 'text-black underline' : 'text-gray-700 hover:opacity-70'}`}
              >
                {category === 'all' ? 'Show All' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filterItems.map((item, index) => (
            <div key={index} className="overflow-hidden rounded shadow-md">
              <img src={item.image} alt={item.title} className="w-full h-80 object-cover rounded" />
              <div className="p-4">
                <h5 className="text-xl md:text-2xl font-semibold mt-3">{item.title}</h5>
                <p className="text-gray-600 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioStandard;
