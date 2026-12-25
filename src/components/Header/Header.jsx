import styles from "../Header/Header.module.css";
import profileImage from '../../assets/images/user.png'
import logo from '../../assets/images/logo.png'
function Header() {
  return (
    <header>
      <div>
        <a href=""><img src={logo} alt="Logo" /></a>
        <nav>
          <ul>
            <li><a href="">Who we are</a></li>
            <li><a href="">Contacts</a></li>
            <li><a href="">Menu</a></li>
          </ul>
        </nav>
        <div>
          <button type="button"><img src={profileImage} alt="ProfileImage" /></button>
          
        </div>
      </div>
    </header>
  );
}

export default Header;
