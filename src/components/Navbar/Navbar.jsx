import { NavLink } from "react-router-dom";
import Fire from "../../assets/fire.png";
import Star from "../../assets/glowing-star.png";
import Party from "../../assets/partying-face.png";
import DarkMode from "../DarkMode/DarkMode";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>🎁MovieBox</h1>

      <div className="navbar_links">
        <DarkMode />
        <NavLink to="/">
          인기순
          <img className="navbar_emoji" src={Fire} alt="fire emoji" />
        </NavLink>
        <NavLink to="/top_rated">
          평점순
          <img className="navbar_emoji" src={Star} alt="star emoji" />
        </NavLink>
        <NavLink to="/upcoming">
          최신순
          <img className="navbar_emoji" src={Party} alt="party emoji" />
        </NavLink>
      </div>
    </nav>
  );
}
