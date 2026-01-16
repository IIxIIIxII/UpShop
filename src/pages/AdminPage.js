import React, { useState, useEffect } from 'react';
import { FaEdit, FaTrash, FaPlus, FaSave, FaTimes } from 'react-icons/fa';
import './AdminPage.css';

const AdminPage = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    category: '',
    price: '',
    description: '',
    stock: '',
    rating: '',
    images: []
  });
  const [imageInput, setImageInput] = useState('');

  useEffect(() => {
    fetch('/products.json')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(error => console.error('Error loading products:', error));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddImage = () => {
    if (imageInput.trim()) {
      setFormData({
        ...formData,
        images: [...formData.images, imageInput]
      });
      setImageInput('');
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };

  const handleEdit = (product) => {
    setEditingProduct(product.id);
    setFormData({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      stock: product.stock,
      rating: product.rating,
      images: [...product.images]
    });
  };

  const handleSave = () => {
    const updatedProduct = {
      ...formData,
      id: editingProduct || Date.now(),
      price: parseInt(formData.price),
      stock: parseInt(formData.stock),
      rating: parseFloat(formData.rating)
    };

    if (editingProduct) {
      // Обновление существующего товара
      const updatedProducts = products.map(p =>
        p.id === editingProduct ? updatedProduct : p
      );
      setProducts(updatedProducts);
    } else {
      // Добавление нового товара
      setProducts([...products, updatedProduct]);
    }

    handleCancel();
  };

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setFormData({
      id: '',
      name: '',
      category: '',
      price: '',
      description: '',
      stock: '',
      rating: '',
      images: []
    });
    setImageInput('');
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({
      id: '',
      name: '',
      category: '',
      price: '',
      description: '',
      stock: '',
      rating: '',
      images: []
    });
  };

  return (
    <div className="admin-page">
      <h1 className="page-title">Панель управления</h1>
      
      <div className="admin-container">
        <div className="admin-form-section">
          <h2>{editingProduct ? 'Редактировать товар' : 'Добавить новый товар'}</h2>
          
          <div className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>Название товара</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Введите название"
                />
              </div>
              
              <div className="form-group">
                <label>Категория</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="">Выберите категорию</option>
                  <option value="Динозавры">Динозавры</option>
                  <option value="Мерч по ОСД">Мерч по ОСД</option>
                  <option value="Лего">Лего</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Цена (₽)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Цена"
                />
              </div>
              
              <div className="form-group">
                <label>Количество в наличии</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Количество"
                />
              </div>
              
              <div className="form-group">
                <label>Рейтинг (0-5)</label>
                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Рейтинг"
                  min="0"
                  max="5"
                  step="0.1"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Описание</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Подробное описание товара"
                rows="4"
              />
            </div>
            
            <div className="form-group">
              <label>Изображения (URL)</label>
              <div className="image-input-group">
                <input
                  type="text"
                  value={imageInput}
                  onChange={(e) => setImageInput(e.target.value)}
                  className="form-control"
                  placeholder="Введите URL изображения"
                />
                <button 
                  type="button" 
                  onClick={handleAddImage}
                  className="btn btn-primary"
                >
                  <FaPlus /> Добавить
                </button>
              </div>
              
              <div className="image-previews">
                {formData.images.map((image, index) => (
                  <div key={index} className="image-preview">
                    <img src={image} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="remove-image-btn"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="form-actions">
              <button onClick={handleSave} className="btn btn-primary save-btn">
                <FaSave /> {editingProduct ? 'Сохранить' : 'Добавить товар'}
              </button>
              
              <button onClick={handleCancel} className="btn btn-outline cancel-btn">
                <FaTimes /> Отмена
              </button>
              
              {!editingProduct && (
                <button onClick={handleAddNew} className="btn btn-outline new-btn">
                  <FaPlus /> Новый товар
                </button>
              )}
            </div>
          </div>
        </div>
        
        <div className="admin-products-section">
          <h2>Список товаров ({products.length})</h2>
          
          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Название</th>
                  <th>Категория</th>
                  <th>Цена</th>
                  <th>В наличии</th>
                  <th>Действия</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className={editingProduct === product.id ? 'editing' : ''}>
                    <td>UP{product.id.toString().padStart(3, '0')}</td>
                    <td>{product.name}</td>
                    <td>
                      <span className="category-badge">{product.category}</span>
                    </td>
                    <td>{product.price} ₽</td>
                    <td>
                      <span className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button 
                          onClick={() => handleEdit(product)}
                          className="action-btn edit-btn"
                          title="Редактировать"
                        >
                          <FaEdit />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="action-btn delete-btn"
                          title="Удалить"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="admin-stats">
            <div className="stat-card">
              <h3>Всего товаров</h3>
              <p className="stat-value">{products.length}</p>
            </div>
            <div className="stat-card">
              <h3>Общая стоимость</h3>
              <p className="stat-value">
                {products.reduce((sum, p) => sum + (p.price * p.stock), 0).toLocaleString()} ₽
              </p>
            </div>
            <div className="stat-card">
              <h3>Товаров в наличии</h3>
              <p className="stat-value">
                {products.filter(p => p.stock > 0).length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;