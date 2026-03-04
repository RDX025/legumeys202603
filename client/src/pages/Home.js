import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>小小豆子，大千世界</h1>
          <p>开启南国豆类植物的奇妙探索之旅 <br /> 玩中学，学中乐</p>
          <Link to="/ecology" className="btn btn-hero">开始探索</Link>
        </div>
      </section>

      <section className="features container">
        <Link to="/ecology" className="card feature-card">
          <div className="icon">🌱</div>
          <h3>认识豆豆</h3>
          <p>了解黄豆、绿豆等常见豆类的生长秘密。</p>
        </Link>
        <Link to="/activities" className="card feature-card">
          <div className="icon">🎨</div>
          <h3>趣味活动</h3>
          <p>磨豆浆、做贴画，动手体验真有趣。</p>
        </Link>
        <Link to="/medicine" className="card feature-card">
          <div className="icon">🍵</div>
          <h3>健康与资源</h3>
          <p>豆类的营养价值与安全教学指南。</p>
        </Link>
      </section>
    </div>
  );
};

export default Home;