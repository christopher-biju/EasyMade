import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Header() {
    return (
        <div>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand><Link to={'/'} className=' text-decoration-none'>MyRecipes</Link></Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            <Nav.Item>
                                <input type="text" className='form-control me-5' placeholder='Search Your recipe' />
                            </Nav.Item>
                            <Link to={'/'} className='ms-5 me-5 text-decoration-none'>Home</Link>
                            <Link to={'/Wishlist'} className='text-decoration-none'>Wishlist</Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}
