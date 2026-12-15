import React, { useEffect, useState } from 'react'
import Header from '../componends/Header'
import { Button } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

function View() {
    const { id } = useParams()
    const { recipes } = useSelector(state => state.recipesReducer)
    const [rRecipe, setRrecipe] = useState({})
    useEffect(() => {
        setRrecipe(recipes.find(item => item.id == id))
    }, [])
    console.log(id);
    return (
        <>
            <Header />
            <div className='container mt-5 mb-5'>
                <div className='d-flex justify-content-end mb-5'>
    <Button variant="info">Add to wishlist</Button>
</div>
                <div className="row">
                    <div className="col-lg-6">
                        <img
                            className='img-fluid mx-auto d-block mb-5'
                            style={{ height: '590px', width: '600px', objectFit: 'contain' }}
                            src={rRecipe?.image}
                            alt={rRecipe?.name || "recipe"}
                        />
                    </div>
                    <div className="col-lg-6">
                        <h2 className='fw-bold'>{rRecipe?.name}</h2>
                        <h3 className='fw-bold my-3'>Cuisine :- <span className='fs-4 fw-normal'>{rRecipe?.cuisine}</span></h3>
                        <h4 className='fw-bold my-3'>Ingredients :- <span className='fs-5 fw-normal'>{rRecipe?.ingredients?.join(', ')}</span></h4>
                        <div>
                            <h4 className='fw-bold'>Instructions :-</h4>
                            <ol className='fs-5'>
                                {rRecipe?.instructions?.map((step, index) => (
                                    <li key={index} className='mb-2'>{step}</li>
                                ))}
                            </ol>
                        </div>
                        <h4 className='fw-bold my-3'>Time : <span className='fs-5 fw-normal'>{rRecipe?.prepTimeMinutes + rRecipe?.cookTimeMinutes} Minutes</span></h4>
                        <h4 className='fw-bold mb-3'>Difficulty : <span className='fs-5 fw-normal'>{rRecipe?.difficulty}</span></h4>

                    </div>
                </div>
            </div>
        </>
    )
}

export default View
