import React, { useState, useEffect } from 'react';

const EcologyPage = () => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => setPlants(data.plants || []))
      .catch(err => console.error('Error fetching content:', err));
  }, []);

  return (
    <div className="container page-ecology">
      <header className="page-header">
        <h1>认识我们身边的豆豆</h1>
        <p>中国南方常见的豆类植物朋友</p>
      </header>

      <div className="plants-grid">
        {plants.map(plant => (
          <div key={plant.id} className="card plant-card">
            <div className="plant-header">
              <h3>{plant.name}</h3>
              <span className="badge">{plant.type}</span>
            </div>
            <div className="plant-body">
              <p><strong>🌱 介绍：</strong> {plant.description}</p>
              <p><strong>⏳ 生长周期：</strong> {plant.growth_cycle}</p>
              <p><strong>☀️ 种植条件：</strong> {plant.conditions}</p>
            </div>
            <div className="plant-activities">
              <h4>相关活动：</h4>
              <div className="tags">
                {plant.activities.map((act, i) => (
                  <span key={i} className="tag">{act}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx="true">{`
        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .plants-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
        }
        .plant-card {
          border-left: 5px solid var(--primary-green);
        }
        .plant-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid #eee;
        }
        .badge {
          background: var(--light-green);
          color: white;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.8rem;
        }
        .plant-body p {
          margin-bottom: 0.8rem;
          color: var(--text-light);
        }
        .plant-activities h4 {
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }
        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .tag {
          background: var(--sun-yellow);
          color: var(--text-dark);
          font-size: 0.8rem;
          padding: 2px 8px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default EcologyPage;