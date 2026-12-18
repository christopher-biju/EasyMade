
import React, { useEffect } from 'react'
import Header from '../componends/Header'
import { useDispatch, useSelector } from 'react-redux';
import { getAllRecipes } from '../redux/Slices/recipesSlice';
import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function AllRecipes() {
    const { loading, recipes, error } = useSelector(state => state.recipesReducer)
    console.log(recipes);
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getAllRecipes())
    }, [])
    return (
        <div className='bg-light min-vh-100'>
            <Header insiderecipes />
            {
                loading ?
                    <div className='mt-5'>
                        <h6 className='text-center'>Loading...</h6>
                    </div>
                    :
                    recipes.length > 0 ?
                        <div className="row mt-4 px-4">
                            {
                                recipes.map(item => (
                                    <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex justify-content-center">
                                        <Card className="shadow border-0 rounded-4 overflow-hidden h-100"
                                            style={{ width: '18rem' }}>
                                            <Card.Img variant="top" src={item.image} style={{ height: '200px', objectFit: 'cover' }} />
                                            <Card.Body className="d-flex flex-column p-3">
                                                <Card.Title className="fw-bold fs-5 text-dark mb-3">{item.name}</Card.Title>
                                                <h6 className="text-secondary mb-3">Cuisine: {item.cuisine}</h6>
                                                <div className="mt-auto pt-2">
                                                    <Link to={`/View/${item.id}`} className='btn btn-warning w-100 fw-semibold rounded-3'>View Details </Link>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </div>
                                ))
                            }
                        </div>
                        :
                        <div className='mt-5'><h6 className='text-center'>No Recipes Found</h6></div>
            }
        </div>
    )
}

export default AllRecipes
