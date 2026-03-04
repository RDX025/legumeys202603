import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [contents, setContents] = useState([]);
  const [newContent, setNewContent] = useState({ title: '', category: 'ecology', content: '' });

  useEffect(() => {
    axios.get('/api/content').then(res => setContents(res.data));
  }, []);

  const addContent = async () => {
    await axios.post('/api/content', newContent);
    setContents([...contents, newContent]);
  };

  return (
    <div>
      <h2>内容管理</h2>
      <input placeholder="标题" value={newContent.title} onChange={e => setNewContent({...newContent, title: e.target.value})} />
      <select value={newContent.category} onChange={e => setNewContent({...newContent, category: e.target.value})}>
        <option value="ecology">生态</option>
        <option value="medicine">药用</option>
        <option value="activity">活动</option>
      </select>
      <textarea placeholder="内容" value={newContent.content} onChange={e => setNewContent({...newContent, content: e.target.value})} />
      <button onClick={addContent}>添加</button>
      <ul>
        {contents.map(c => <li key={c._id}>{c.title}</li>)}
      </ul>
    </div>
  );
};

export default AdminPanel;