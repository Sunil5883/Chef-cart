// src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import DishList from './components/DishList';
import IngredientDetail from './components/IngredientDetail';
import './App.css';

function App() {
  return (
    <Router>
      <AppProvider>
        <Routes>
          <Route path="/" element={<DishList />} />
          <Route path="/ingredient/:id" element={<IngredientDetail />} />
        </Routes>
      </AppProvider>
    </Router>
  );
}

export default App;