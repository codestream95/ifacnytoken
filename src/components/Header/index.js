import React from "react";
import { Navbar, Container, Nav, NavDropdown, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import logoimage from "../../assets/images/logo.svg";

const Header = () => {
  let navigate = useNavigate();
  return (
    <header className="inside-sidebar">
      <Navbar expand="lg" variant="dark">
        <Navbar.Brand href="/">
          <img src={logoimage} alt="logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse
          className="collapse navbar-collapse"
          id="basic-navbar-nav"
        >
          <Nav className="navbar-nav mx-auto">
            {/* <NavDropdown title="Concept" id="basic-nav-dropdown">
              <NavDropdown.Item href="/Wallet">Wallet</NavDropdown.Item>
              <NavDropdown.Item href="/exchange">Tokenomics</NavDropdown.Item>
              <NavDropdown.Item href="/chat">chat</NavDropdown.Item>
              <NavDropdown.Item href="/launchpad">Launchpad</NavDropdown.Item>
              <NavDropdown.Item href="/vpn-and-browser">
                VPN + Browser
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="/dashboard">Download fancythattoken</Nav.Link>
            <Nav.Link href="/">Bridge</Nav.Link>

            <NavDropdown title="Resources" id="basic-nav-dropdown">
              <NavDropdown.Item href="/tokenomics">Tokenomics</NavDropdown.Item>
              <NavDropdown.Item href="/roadmap">Roadmap</NavDropdown.Item>
              <NavDropdown.Item href="/partner-program">
                Referral
              </NavDropdown.Item>
              <NavDropdown.Item href="/team">Team</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="/whitepaper">Whitepaper</Nav.Link>
            <Nav.Link href="/blog">Blog</Nav.Link>
            <Nav.Link href="/contact">Contact</Nav.Link>
            <Nav.Link href="/">Logout</Nav.Link> */}
            <Link className="nav-item nav-link" to="/how-to-buy">
              How To Buy
            </Link>
            <Link className="nav-item nav-link" to="/tokenomics">
              Tokenomics
            </Link>
            <Link className="nav-item nav-link" to="/roadmap">
              Roadmap
            </Link>
            <Link className="nav-item nav-link" to="/smart-contracts">
              Smart Contracts
            </Link>
            <Link className="nav-item nav-link" to="/vesting-schedule">
              Vesting Schedule
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </header>
  );
};

export default Header;