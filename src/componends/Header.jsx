import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchRecipe } from '../redux/Slices/recipesSlice'
import { searchWishlistRecipe } from '../redux/Slices/wishlistSlice'

export default function Header({ insiderecipes, insidewishlist }) {
    const dispatch = useDispatch()
    return (
        <div>
            <Navbar expand="lg" className="bg-white py-3 shadow">
                <Container>
                    <Navbar.Brand>
                        <Link to={'/'} className='text-decoration-none fw-bold fs-4'>
                            <img src="https://png.pngtree.com/template/20191015/ourmid/pngtree-chef-abstract-kitchener-cooky-icon-logo-image_317353.jpg" alt="" style={{ width: '62px', height: '62px', objectFit: 'contain' }} className='me-1' />
                            EasyCook
                        </Link>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto align-items-lg-center gap-4">
                            {
                                insiderecipes &&
                                <Nav.Item>
                                    <input onChange={e => dispatch(searchRecipe(e.target.value))} type="text" className='form-control' placeholder='Search Your recipe' style={{ width: '250px' }} />
                                </Nav.Item>
                            }
                            {
                                insidewishlist &&
                                <Nav.Item>
                                    <input onChange={e => dispatch(searchWishlistRecipe(e.target.value))} type="text" className='form-control' placeholder='Search Your recipe' style={{ width: '250px' }} />
                                </Nav.Item>
                            }
                            <Link to={'/'} className='text-decoration-none text-dark fw-semibold fs-5'>Home</Link>
                            <Link to={'/Wishlist'} className='text-decoration-none text-dark fw-semibold fs-5'>Wishlist</Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}
