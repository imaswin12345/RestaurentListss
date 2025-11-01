import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'
function Header() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand ><Link style={{textDecoration:"none"}} to={'/'}>
        <img src={logo} alt="logo"
                style={{ 
                width: '40px',  
                height: 'auto', 
                marginRight:"15px",
                marginBottom:"5px"}} ></img>
        FOOD-OFF</Link></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
        </Navbar.Collapse>
      </Container>
    </Navbar>
  
  )
}

export default Header