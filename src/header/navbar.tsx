import login from "../assets/images/login1.png";
import logo from '../assets/images/logo.png'
import "./navbar.css";

function Navbar() {
  return (
    <header className="header">
      <div className="nav">
        <div className="left-nav">
          <a href="#">Кабинет метролога</a>
          <a href="#">Цены</a>
          <a href="#">Попробовать</a>
        </div>
        <div className="right-nav">
          <button>
            <img src={login} alt="" />
            <p>Войти</p>
          </button>
        </div>
      </div>

      <div className="nav-bottom">
        <div className="nav-logo">
            <img src={logo} alt="" />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
