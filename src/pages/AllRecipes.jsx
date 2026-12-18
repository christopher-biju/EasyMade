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
        <div>
            <Header insiderecipes />
            {
                loading ?
                    <div className='mt-5'><h6 className='text-center'>Loading...</h6></div>
                    :
                    recipes.length > 0 ?
                        <div className="row mt-3 p-3">
                            {
                                recipes.map(item => (
                                    <div key={item.id} className="col-lg-3 mb-5">
                                        <Card style={{ width: '18rem' }}>
                                            <Card.Img variant="top" src={item.image} />
                                            <Card.Body>
                                                <Card.Title>{item.name}</Card.Title>
                                                <h5>cuisine : {item.cuisine}</h5>
                                                <Link to={`/View/${item.id}`} className='btn btn-warning mt-3'>View More</Link>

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
