// src/components/IngredientDetail.js
import { useParams } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import dishes from '../data/dishes';

function IngredientDetail() {
  const { id } = useParams();
  const dish = dishes.find((d) => d.id == id);
  const { selectedDishes, setSelectedDishes } = useContext(AppContext);

  const toggleSelected = (dishId) => {
    setSelectedDishes((prev) =>
      prev.includes(dishId) ? prev.filter((d) => d !== dishId) : [...prev, dishId]
    );
  };

  if (!dish) return <div>Dish not found</div>;

  return (
    <div className="ingredient-detail-container">
      <img src={dish.image} alt={dish.name} className="detail-image" />
      <h1 className="detail-name">
        {dish.name}
        <span className={dish.type === 'VEG' ? 'veg-dot' : 'nonveg-dot'} />
      </h1>
      <p className="detail-description">{dish.description}</p>
      <button
        onClick={() => toggleSelected(dish.id)}
        className={selectedDishes.includes(dish.id) ? 'remove-btn' : 'add-btn'}
      >
        {selectedDishes.includes(dish.id) ? 'Remove' : 'Add +'}
      </button>
      <h2>Ingredients</h2>
      <p>For 2 people</p>
      <ul className="ingredient-list">
        {dish.ingredients.map((ing, index) => (
          <li key={index}>
            {ing.name} <span>{ing.quantity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default IngredientDetail;