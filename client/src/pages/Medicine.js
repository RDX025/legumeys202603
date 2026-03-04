import React, { useState, useEffect } from 'react';

const MedicinePage = () => {
  const [resources, setResources] = useState({ safety_tips: [], teaching_goals: [] });

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => setResources(data.resources || { safety_tips: [], teaching_goals: [] }))
      .catch(err => console.error('Error fetching resources:', err));
  }, []);

  return (
    <div className="container page-medicine">
      <header className="page-header">
        <h1>健康与资源</h1>
        <p>豆类的营养价值与安全教学指南</p>
      </header>

      <section className="section-card card">
        <h3>📊 豆类营养与功效大比拼</h3>
        <div className="table-responsive">
          <table className="nutrition-table">
            <thead>
              <tr>
                <th>豆类</th>
                <th>蛋白质 (g/100g)</th>
                <th>维生素B (mg)</th>
                <th>功效</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>黄豆</td>
                <td>36</td>
                <td>0.8</td>
                <td>补钙，促进骨骼发育</td>
              </tr>
              <tr>
                <td>绿豆</td>
                <td>24</td>
                <td>0.5</td>
                <td>清热解毒，消暑安神</td>
              </tr>
              <tr>
                <td>黑豆</td>
                <td>36</td>
                <td>0.9</td>
                <td>补肾，增强免疫力</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="resources-grid">
        <section className="section-card card safety-card">
          <h3>⚠️ 安全注意事项</h3>
          <ul>
            {resources.safety_tips.map((tip, i) => <li key={i}>{tip}</li>)}
          </ul>
        </section>

        <section className="section-card card goals-card">
          <h3>🎯 教学目标</h3>
          <ul>
            {resources.teaching_goals.map((goal, i) => <li key={i}>{goal}</li>)}
          </ul>
        </section>
      </div>

      <style jsx="true">{`
        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .section-card {
          margin-bottom: 2rem;
        }
        .section-card h3 {
          border-bottom: 2px solid #eee;
          padding-bottom: 1rem;
          margin-bottom: 1rem;
          color: var(--dark-green);
        }
        .nutrition-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 1rem;
        }
        .nutrition-table th, .nutrition-table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }
        .nutrition-table th {
          background-color: var(--primary-green);
          color: white;
        }
        .nutrition-table tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        .resources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .safety-card ul, .goals-card ul {
          list-style-type: none;
        }
        .safety-card li {
          margin-bottom: 0.8rem;
          padding-left: 1.5rem;
          position: relative;
        }
        .safety-card li::before {
          content: "!";
          position: absolute;
          left: 0;
          color: white;
          background: #f44336;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          text-align: center;
          font-size: 12px;
          line-height: 18px;
        }
        .goals-card li {
          margin-bottom: 0.8rem;
          padding-left: 1.5rem;
          position: relative;
        }
        .goals-card li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: white;
          background: var(--primary-green);
          width: 18px;
          height: 18px;
          border-radius: 50%;
          text-align: center;
          font-size: 12px;
          line-height: 18px;
        }
      `}</style>
    </div>
  );
};

export default MedicinePage;