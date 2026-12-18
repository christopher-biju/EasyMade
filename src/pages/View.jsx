
import React, { useEffect, useState } from 'react'
import Header from '../componends/Header'
import { Button } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/Slices/wishlistSlice'
import Swal from 'sweetalert2'

function View() {
    const { id } = useParams()
    const { recipes } = useSelector(state => state.recipesReducer)
    const { allWishlist } = useSelector(state => state.wishlistReducer)
    const [rRecipe, setRrecipe] = useState({})
    useEffect(() => {
        setRrecipe(recipes.find(item => item.id == id))
    }, [])
    console.log(id);
    const dispatch = useDispatch()
    const handleWishlist = () => {
        const existingItem = allWishlist.find(item => item?.id == rRecipe?.id)
        if (existingItem) {
            Swal.fire({
                title: "Sorry",
                text: 'Recipe Alredy In Your Wishlist',
                icon: "error",
                confirmButtonText: "ok"
            })
        }
        else {
            dispatch(addToWishlist(rRecipe))
            Swal.fire({
                title: "Good",
                text: 'Recipe Add To Your Wishlist',
                icon: "success",
                confirmButtonText: "ok"
            })
        }
    }
    return (
        <div className='bg-light min-vh-100'>
            <Header />
            <div className='container pt-5 pb-5'>
                <div className='d-flex justify-content-end mb-5'>
                    <Button onClick={handleWishlist} variant="info" className='fw-semibold px-4 py-2 shadow-sm rounded-3'>Add to Wishlist</Button>
                </div>
                <div className="row bg-white shadow-sm rounded-4 p-4 g-4">
                    <div className="col-lg-5 d-flex align-items-start justify-content-center">
                        <img className='img-fluid rounded-4' style={{ height: '450px', width: '100%', objectFit: 'cover' }} src={rRecipe?.image} alt={rRecipe?.name || "recipe"} />
                    </div>
                    <div className="col-lg-7">
                        <h2 className='fw-bold text-dark mb-4'>{rRecipe?.name}</h2>
                        <h5 className='fw-bold mb-3'>Cuisine:<span className='fs-5 fw-normal text-secondary ms-2'>{rRecipe?.cuisine}</span></h5>
                        <div className='mb-4'>
                            <h5 className='fw-bold mb-2'>Ingredients:</h5>
                            <p className='fs-6 text-secondary lh-lg'>{rRecipe?.ingredients?.join(', ')}</p>
                        </div>
                        <div className='mb-4'>
                            <h5 className='fw-bold mb-3'>Instructions:</h5>
                            <ol className='text-secondary lh-lg ps-4'>
                                {rRecipe?.instructions?.map((step, index) => (
                                    <li key={index} className='mb-2'>
                                        {step}
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <hr />
                        <div className='row mt-3'>
                            <div className='col-md-6 mb-3'>
                                <h6 className='fw-bold'>Preparation & Cooking Time</h6>
                                <p className='text-secondary fs-6'>{rRecipe?.prepTimeMinutes + rRecipe?.cookTimeMinutes} Minutes</p>
                            </div>
                            <div className='col-md-6 mb-3'>
                                <h6 className='fw-bold'>Difficulty</h6>
                                <p className='text-secondary fs-6'>{rRecipe?.difficulty}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default View
