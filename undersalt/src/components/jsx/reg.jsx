// components/jsx/reg.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/reg.css';
import saltImage from '../img/salt.png';

const Reg = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        lastName: '',
        firstName: '',
        login: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleFirstStepSubmit = (e) => {
        e.preventDefault();
        if (formData.lastName && formData.firstName && formData.login) {
            setStep(2);
        }
    };

    const handleSecondStepSubmit = (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            alert('Пароли не совпадают!');
            return;
        }
        
        console.log('Все данные формы:', formData);
        navigate('/profile');
    };

    const goBack = () => {
        if (step === 1) {
            navigate('/');
        } else {
            setStep(1);
        }
    };

    return (
        <div className="registration-container">
            {/* Кнопка Назад сверху слева */}
            <button type="button" className="back-button-top" onClick={goBack}>
                Назад
            </button>

            {/* Левая часть - форма */}
            <form className="registration-form" onSubmit={step === 1 ? handleFirstStepSubmit : handleSecondStepSubmit}>
                <div className="form-content">
                    <div className="form-header">
                        <h2 className="form-title">Регистрация</h2>
                    </div>
                    
                    {step === 1 ? (
                        <>
                            <div className="form-group">
                                <label htmlFor="lastName">Фамилия</label>
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="firstName">Имя</label>
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="login">Логин</label>
                                <input
                                    type="text"
                                    id="login"
                                    name="login"
                                    value={formData.login}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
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
                                    minLength="6"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="confirmPassword">Повтор пароля</label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                    minLength="6"
                                />
                            </div>
                        </>
                    )}

                    <div className="buttons-container">
                        <button type="submit" className="submit-button">
                            {step === 1 ? 'Продолжить' : 'Зарегистрироваться'}
                        </button>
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

export default Reg;