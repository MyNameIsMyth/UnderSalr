// components/jsx/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/main.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <header className="home-header">
        <h1>Главная страница</h1>
        <p>Добро пожаловать в наше приложение!</p>
      </header>
      
      <main className="home-main">
        <div className="navigation-buttons">
          <button 
            className="nav-button primary"
            onClick={() => navigate('/registration')}
          >
            Регистрация
          </button>
          
          <button 
            className="nav-button secondary"
            onClick={() => navigate('/login')}
          >
            Вход
          </button>
          
          <button 
            className="nav-button profile"
            onClick={() => navigate('/profile')}
          >
            Профиль
          </button>
        </div>
      </main>
    </div>
  );
};

export default Home;