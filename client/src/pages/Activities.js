import React, { useState, useEffect } from 'react';

const ActivitiesPage = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => setActivities(data.activities || []))
      .catch(err => console.error('Error fetching activities:', err));
  }, []);

  return (
    <div className="container page-activities">
      <header className="page-header">
        <h1>幼儿园趣味豆类活动</h1>
        <p>动手做、用心玩，发现豆子的无限可能</p>
      </header>

      <div className="activities-list">
        {activities.map(activity => (
          <div key={activity.id} className="card activity-card">
            <div className="activity-icon">
              {activity.category === '食品制作' && '🍲'}
              {activity.category === '观察实验' && '🔬'}
              {activity.category === '手工艺术' && '🎨'}
            </div>
            <div className="activity-content">
              <h3>{activity.title}</h3>
              <div className="activity-meta">
                <span className="tag-category">{activity.category}</span>
                <span className="tag-age">适合年龄: {activity.age_group}</span>
              </div>

              <div className="activity-details">
                <div className="materials">
                  <h4>📦 准备材料:</h4>
                  <ul>
                    {activity.materials.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>
                </div>
                <div className="steps">
                  <h4>👣 活动步骤:</h4>
                  <ol>
                    {activity.steps.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                </div>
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
        .activities-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .activity-card {
          display: flex;
          align-items: flex-start;
          gap: 2rem;
          padding: 2rem;
        }
        .activity-icon {
          font-size: 4rem;
          background: var(--cream-white);
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .activity-content {
          flex: 1;
        }
        .activity-meta {
          margin: 0.5rem 0 1.5rem;
          display: flex;
          gap: 1rem;
          font-size: 0.9rem;
        }
        .tag-category {
          color: var(--primary-green);
          font-weight: bold;
        }
        .tag-age {
          color: var(--text-light);
        }
        .activity-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .materials ul, .steps ol {
          padding-left: 1.2rem;
          margin-top: 0.5rem;
          color: var(--text-dark);
        }
        h4 {
          color: var(--earth-brown);
          border-bottom: 2px solid var(--sun-yellow);
          display: inline-block;
          padding-bottom: 2px;
        }
      `}</style>
    </div>
  );
};

export default ActivitiesPage;