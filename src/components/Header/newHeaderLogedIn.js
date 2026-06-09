import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { LOGIN } from "../../redux/constant.actionTypes";
import { toast } from "../../components/Toast/Toast";
import { useDispatch, useSelector } from "react-redux";
import logo from "../../assets/images/logo.svg";
import mobile_menu from "../../assets/images/mobile-menu.png";
import { disconnectAddress } from "../../redux/_actions/user.action";

const NewHeaderLogedIn = () => {
  let navigate = useNavigate();
  const dispatch = useDispatch();

  const userLogout = async () => {
    //await dispatch(disconnectAddress());
    localStorage.clear();
    dispatch({ type: LOGIN, payload: "" });
    dispatch({ type: USER_ADDRESS, payload: "" });
    dispatch({ type: USER_WALLET, payload: "" });
    dispatch({ type: SIGNUP, payload: "" });
    await dispatch(disconnectAddress());

    toast.success("Logout Successfully.");
    navigate(`/`);
  };
  return (
    <header>
      <nav className="navbar navbar-expand-lg">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="logo" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon">
            <img src={mobile_menu} width="20" />
          </span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle"
                to="#"
                id="navbarDropdown"
                role="button"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Concept
              </Link>
              <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                <Link className="dropdown-item" to="/wallet">
                  Wallet
                </Link>
                <Link className="dropdown-item" to="/exchange">
                  Tokenomics
                </Link>
                <Link className="dropdown-item" to="/chat">
                  chat
                </Link>
                <Link className="dropdown-item" to="/launchpad">
                  Launchpad
                </Link>
                <Link className="dropdown-item" to="/vpn-and-browser">
                  VPN + Browser
                </Link>
              </div>
            </li>

            <li className="nav-item ">
              <Link className="nav-link" to="/dashboard">
                Download fancythattoken
              </Link>
            </li>
            <li className="nav-item ">
              <Link className="nav-link" to="/">
                Bridge
              </Link>
            </li>
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle"
                to="/"
                id="navbarDropdown"
                role="button"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Resources
              </Link>
              <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                <Link className="dropdown-item" to="/tokenomics">
                  Tokenomics
                </Link>
                <Link className="dropdown-item" to="/roadmap">
                  Roadmap
                </Link>
                <Link className="dropdown-item" to="/partner-program">
                  Referral
                </Link>
                <Link className="dropdown-item" to="/team">
                  Team
                </Link>
              </div>
            </li>
            <li className="nav-item ">
              <Link className="nav-link" to="/whitepaper">
                Whitepaper
              </Link>
            </li>
            <li className="nav-item ">
              <Link className="nav-link" to="/blog">
                Blog
              </Link>
            </li>
            <li className="nav-item ">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
          <form className="form-inline my-2 my-lg-0">
            <button
              className="btn theme-btn my-2 my-sm-0"
              type="submit"
              onClick={() => userLogout()}
            >
              Logout
            </button>
          </form>
        </div>
      </nav>
    </header>
  );
};

export default NewHeaderLogedIn;
