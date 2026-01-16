import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { FaFilter, FaSearch, FaTimes } from 'react-icons/fa';
import './ProductsPage.css';

const ProductsPage = ({ user, addToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    fetch('/products.json')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading products:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = products;

    // Фильтр по категории
    if (selectedCategory !== 'Все') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Поиск
    if (searchTerm) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Сортировка
    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, searchTerm, sortBy]);

  const categories = ['Все', ...new Set(products.map(p => p.category))];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Загрузка товаров...</p>
      </div>
    );
  }

  return (
    <div className="products-page">
      <h1 className="page-title">Каталог товаров</h1>
      
      <div className="filters-container">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="clear-search">
              <FaTimes />
            </button>
          )}
        </div>
        
        <div className="filter-group">
          <FaFilter className="filter-icon" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена (по возрастанию)</option>
            <option value="price-desc">Цена (по убыванию)</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>
      </div>
      
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <h3>Товары не найдены</h3>
          <p>Попробуйте изменить параметры поиска</p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('Все');
              setSortBy('default');
            }}
            className="btn btn-primary"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <>
          <p className="products-count">Найдено товаров: {filteredProducts.length}</p>
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                user={user}
                addToCart={addToCart}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProductsPage;