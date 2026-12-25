import styles from "../Header/Header.module.css";
function Header() {
  return (
    <header>
      <div>
        <a href="">24/7 Weather</a>
        {/* <nav> */}
          <ul>
            <li>Who we are</li>
            <li>Contacts</li>
            <li>Menu</li>
          </ul>
        {/* </nav> */}
        <div>
          <button type="button">Sign Up</button>
          <img src="" alt="profile_image" />
        </div>
      </div>
    </header>
  );
}

export default Header;
