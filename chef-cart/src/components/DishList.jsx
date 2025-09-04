// src/components/DishList.js
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import dishes from '../data/dishes';

function DishList() {
  const { selectedDishes, setSelectedDishes } = useContext(AppContext);
  const [currentTab, setCurrentTab] = useState('Main Course');
  const [search, setSearch] = useState('');
  const [filterVeg, setFilterVeg] = useState(true);
  const [filterNonVeg, setFilterNonVeg] = useState(true);

  const toggleSelected = (id) => {
    setSelectedDishes((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const mealTypes = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];
  const targets = {
    STARTER: 12,
    'MAIN COURSE': 9,
    DESSERT: 6,
    SIDES: 6,
  };

  const getSelectedCount = (mealType) =>
    selectedDishes.filter((id) => dishes.find((d) => d.id === id)?.mealType === mealType).length;

  const totalSelected = selectedDishes.length;

  const filteredDishes = dishes.filter(
    (d) =>
      d.mealType === currentTab &&
      d.name.toLowerCase().includes(search.toLowerCase()) &&
      ((filterVeg && d.type === 'VEG') || (filterNonVeg && d.type === 'NON-VEG'))
  );

  const grouped = filteredDishes.reduce((acc, d) => {
    const key = d.category.name;
    if (!acc[key]) acc[key] = [];
    acc[key].push(d);
    return acc;
  }, {});

  return (
    <div className="app-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search dish for your party..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="tabs">
        {mealTypes.map((tab) => (
          <button
            key={tab}
            onClick={() => setCurrentTab(tab)}
            className={currentTab === tab ? 'tab-active' : 'tab'}
          >
            {tab} {getSelectedCount(tab)}/{targets[tab]}
          </button>
        ))}
      </div>
      <div className="filters">
        <button
          onClick={() => setFilterVeg(!filterVeg)}
          className={filterVeg ? 'filter-active' : 'filter'}
        >
          Veg
        </button>
        <button
          onClick={() => setFilterNonVeg(!filterNonVeg)}
          className={filterNonVeg ? 'filter-active' : 'filter'}
        >
          Non-Veg
        </button>
      </div>
      <div className="dish-list">
        {Object.keys(grouped).map((group) => (
          <div key={group}>
            <h2 className="category-heading">{group}</h2>
            {grouped[group].map((d) => (
              <div key={d.id} className="dish-card">
                <img src={d.image} alt={d.name} className="dish-image" />
                <div className="dish-info">
                  <h3 className="dish-name">
                    {d.name}
                    <span className={d.type === 'VEG' ? 'veg-dot' : 'nonveg-dot'} />
                  </h3>
                  <p className="dish-description">
                    {d.description} <span className="read-more">Read more</span>
                  </p>
                  <Link to={`/ingredient/${d.id}`} className="ingredient-link">
                    Ingredient
                  </Link>
                  <button
                    onClick={() => toggleSelected(d.id)}
                    className={selectedDishes.includes(d.id) ? 'remove-btn' : 'add-btn'}
                  >
                    {selectedDishes.includes(d.id) ? 'Remove' : 'Add +'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="bottom-bar">
        <div className="summary">
          Total Dish Selected {totalSelected}
        </div>
        <button className="continue-btn">Continue</button>
      </div>
      </div>
  );
}

export default DishList;