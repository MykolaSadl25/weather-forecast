import { Component } from "react";
import { createPortal } from "react-dom";
import style from "./Modal.module.css";

class Model extends Component {
  state = {
    username: "",
    email: "",
    password: "",
  };

  componentDidMount() {
    window.addEventListener("keydown", this.handleEscCloseModal);
    document.body.style.overflow = "hidden";
  }

  componentWillUnmount() {
    window.removeEventListener("keydown", this.handleEscCloseModal);
    document.body.style.overflow = "";
  }

  handleEscCloseModal = (evt) => {
    if (evt.code === "Escape") {
      this.props.onClose();
    }
  };

  handleBackdropClose = (evt) => {
    if (evt.target === evt.currentTarget) {
      this.props.onClose();
    }
  };

  handleChange = (evt) => {
    const { name, value } = evt.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (evt) => {
    evt.preventDefault();
    const { username, email, password } = this.state;
    if (!email.includes("@")) return;
    this.props.onRegister({ username: username.trim(), email: email.trim(), password });
    this.props.onClose();
  };

  render() {
    const { username, email, password } = this.state;

    return createPortal(
      <div className={style.backdrop} onClick={this.handleBackdropClose}>
        <div className={style.modal}>
          <button className={style.close} type="button" onClick={this.props.onClose}>
            X
          </button>
          <p className={style.SingUp}>Sign up</p>
          <form onSubmit={this.handleSubmit}>
            <ul className={style.RegList}>

              <li className={style.List}>
                <label className={style.label} htmlFor="Username">Username</label>
                <input
                  className={style.input}
                  type="text"
                  id="Username"
                  name="username"
                  value={username}
                  onChange={this.handleChange}
                  placeholder="Username"
                  required
                />
              </li>
              <li className={style.List}>
                <label className={style.label} htmlFor="email">E-mail</label>
                <input
                  className={style.input}
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={this.handleChange}
                  placeholder="E-mail"
                  pattern=".*@.*"
                  required
                />
              </li>
              <li className={style.List}>
                <label className={style.label} htmlFor="password">Password</label>
                <input
                  className={style.input}
                  type="password"
                  id="password"
                  name="password"
                  value={password}
                  onChange={this.handleChange}
                  placeholder="Password"
                  required
                />
              </li>
              
            </ul>
            <button type="submit" className={style.button}>Sign Up</button>
          </form>
          <p className={style.p}>Already have an account? <span className={style.span}>Log In</span></p>
        </div>
      </div>,
      document.body
    );
  }
}

export default Model;
