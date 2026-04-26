import React from 'react';
import './FilterBar.css';

const fallbackCategories = ['All'];

const FilterBar = ({ activeCategory, setActiveCategory, categories = fallbackCategories }) => {
  return (
    <div className="filter-container">
      <div className="filter-scroll">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
