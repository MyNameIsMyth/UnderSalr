// components/jsx/login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../css/login.css';
import saltImage from '../img/salt.png';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Здесь будет логика входа
        console.log('Данные для входа:', formData);
        navigate('/profile');
    };

    const goBack = () => {
        navigate('/');
    };

    return (
        <div className="login-container">
            {/* Кнопка Назад сверху слева */}
            <button type="button" className="back-button-top" onClick={goBack}>
                Назад
            </button>

            {/* Левая часть - форма */}
            <form className="login-form" onSubmit={handleSubmit}>
                <div className="form-content">
                    <div className="form-header">
                        <h2 className="form-title">Вход</h2>
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="email">Почта</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Пароль</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="submit-button">
                        Войти
                    </button>

                    <div className="register-link">
                        <p>
                            Если нет аккаунта, то <Link to="/reg">зарегистрироваться</Link>
                        </p>
                    </div>
                </div>
            </form>

            {/* Правая часть - картинка */}
            <div className="image-container">
                <img src={saltImage} alt="Salt" className="salt-image" />
            </div>
        </div>
    );
};

export default Login;