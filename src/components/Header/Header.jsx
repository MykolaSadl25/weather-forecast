import styles from "./Header.module.css";
import profileImage from "../../assets/images/user.png";
import logo from "../../assets/images/logo.png";
import arrow from "../../assets/images/arrow-down.png";

function Header({ onOpenModal , user}) {
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerbox}`}>
        <a href="/" className={styles.logo}>
          <img src={logo} alt="Weather dashboard" />
        </a>

<button type="button" className={styles.menuButton}>
  Menu
  <img src={arrow} alt="" />
</button>

        
        <nav className={styles.nav}>
          <ul>
            <li><a href="">Who we are</a></li>
            <li><a href="">Contacts</a></li>
            <li><a href="">Menu</a></li>
          </ul>
        </nav>

        <div className={styles.actions}>
        {user ? (
            <span className={styles.username}>{user.username}</span>
          ) : (
            <button type="button" className={styles.signUp} onClick={onOpenModal}>
              Sign Up
            </button>
          )}

          <div className={styles.profile}>
            <button type="button">
              <img src={profileImage} alt="Profile" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
