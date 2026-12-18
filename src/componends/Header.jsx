import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchRecipe } from '../redux/Slices/recipesSlice'
import { searchWishlistRecipe } from '../redux/Slices/wishlistSlice'

export default function Header({ insiderecipes }) {
    const dispatch = useDispatch()
    return (
        <div>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand><Link to={'/'} className=' text-decoration-none'>MyRecipes</Link></Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            {
                                insiderecipes ?
                                    <Nav.Item>
                                        <input onChange={e => dispatch(searchRecipe(e.target.value))} type="text" className='form-control me-5' placeholder='Search Your recipe' />
                                    </Nav.Item>
                                    :
                                    <Nav.Item>
                                        <input onChange={e => dispatch(searchWishlistRecipe(e.target.value))} type="text" className='form-control me-5' placeholder='Search Your recipe' />
                                    </Nav.Item>
                            }
                            <Link to={'/'} className='ms-5 me-5 text-decoration-none'>Home</Link>
                            <Link to={'/Wishlist'} className='text-decoration-none'>Wishlist</Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}
