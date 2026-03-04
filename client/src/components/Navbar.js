import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>🌱 豆趣乐园</h1>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">首页</Link></li>
        <li><Link to="/ecology">认识豆豆</Link></li>
        <li><Link to="/activities">趣味活动</Link></li>
        <li><Link to="/medicine">健康/资源</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;