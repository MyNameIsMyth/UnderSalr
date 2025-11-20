// components/jsx/profile.jsx
import React, { useState } from 'react';
import '../css/profile.css';

const Profile = () => {
    const [activeMenu, setActiveMenu] = useState('favorites');
    
    // Пример данных пользователя
    const userData = {
        firstName: 'Иван',
        lastName: 'Иванов',
        phone: '+79123456789',
        card: '1234567812345678'
    };

    // Функция для маскировки телефона
    const maskPhone = (phone) => {
        return phone.replace(/(\+\d)(\d{2})(\d{7})/, '$1 $2 *******');
    };

    // Функция для маскировки карты
    const maskCard = (card) => {
        return card.replace(/(\d{12})(\d{4})/, '**** **** **** $2');
    };

    // Пример данных товаров
    const deliveryProducts = [
        { id: 1, name: 'Товар 1' },
        { id: 2, name: 'Товар 2' },
        { id: 3, name: 'Товар 3' }
    ];

    const recommendedProducts = [
        { id: 4, name: 'Товар 4' },
        { id: 5, name: 'Товар 5' },
        { id: 6, name: 'Товар 6' }
    ];

    return (
        <div className="profile-container">
            <div className="grid-system">
                {/* Шапка */}
                <header className="header">
                    <div className="logo">UnderSalt</div>
                    <div className="header-buttons">
                        <button className="header-btn">Избранное</button>
                        <button className="header-btn">Корзина</button>
                    </div>
                </header>

                {/* Основной контент */}
                <main className="main-content">
                    {/* Заголовок */}
                    <h1 className="page-title">Личный кабинет</h1>

                    {/* Информация о пользователе */}
                    <div className="profile-info">
                        <div className="avatar"></div>
                        <div className="user-details">
                            <h2>{userData.lastName} {userData.firstName}</h2>
                            <p className="phone-number">
                                Телефон: {maskPhone(userData.phone)}
                            </p>
                            <p className="card-number">
                                Привязанная карта: {maskCard(userData.card)}
                            </p>
                        </div>
                    </div>

                    {/* Основные блоки */}
                    <div className="content-sections">
                        {/* Левая часть - Доставка и Рекомендации */}
                        <div className="left-section">
                            <div className="delivery-section">
                                <h3 className="section-title">Доставка</h3>
                                <div className="products-grid">
                                    {deliveryProducts.map(product => (
                                        <div key={product.id} className="product-card">
                                            <div className="product-image"></div>
                                            <div className="product-name">{product.name}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="recommendations-section">
                                <h3 className="section-title">Рекомендуем вам</h3>
                                <div className="products-grid">
                                    {recommendedProducts.map(product => (
                                        <div key={product.id} className="product-card">
                                            <div className="product-image"></div>
                                            <div className="product-name">{product.name}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Правая часть - Меню */}
                        <div className="right-section">
                            <div className="menu-container">
                                <div className="menu-header">
                                    <button 
                                        className={`menu-btn ${activeMenu === 'favorites' ? 'active' : ''}`}
                                        onClick={() => setActiveMenu('favorites')}
                                    >
                                        Избранное (5)
                                    </button>
                                    <button 
                                        className={`menu-btn ${activeMenu === 'cart' ? 'active' : ''}`}
                                        onClick={() => setActiveMenu('cart')}
                                    >
                                        Корзина (5)
                                    </button>
                                    <button 
                                        className={`menu-btn ${activeMenu === 'reviews' ? 'active' : ''}`}
                                        onClick={() => setActiveMenu('reviews')}
                                    >
                                        Отзывы (5)
                                    </button>
                                </div>
                                
                                <div className="menu-content">
                                    {activeMenu === 'favorites' && 'Здесь будут избранные товары'}
                                    {activeMenu === 'cart' && 'Здесь будет корзина'}
                                    {activeMenu === 'reviews' && 'Здесь будут отзывы'}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Подвал */}
                <footer className="footer">
                </footer>
            </div>
        </div>
    );
};

export default Profile;