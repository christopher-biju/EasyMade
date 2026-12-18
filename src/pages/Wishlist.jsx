
import React from 'react'
import { Button, Card } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Header from '../componends/Header'
import Swal from 'sweetalert2'
import { emptyWishlist, removeFromWishlist } from '../redux/Slices/wishlistSlice'

function Wishlist() {
  const { allWishlist } = useSelector(state => state.wishlistReducer)
  const dispatch = useDispatch()
  const removeWishlist = () => {
    dispatch(emptyWishlist())
    Swal.fire({
      title: "Good",
      text: 'Recipes Removed From Your Wishlist',
      icon: "success",
      confirmButtonText: "ok"
    })
  }
  const deleteWishlist = (id) => {
    dispatch(removeFromWishlist(id))
    Swal.fire({
      title: "Good",
      text: 'Recipe Removed From Your Wishlist',
      icon: "success",
      confirmButtonText: "ok"
    })
  }
  return (
    <div className='bg-light min-vh-100'>
      <Header insidewishlist />
      {
        allWishlist.length > 0 ?
          <>
            <div className='container pt-4'>
              <div className='d-flex justify-content-between align-items-center mb-4'>
                <h3 className='fw-bold text-dark mb-0'>My Wishlist</h3>
                <Button onClick={removeWishlist} variant="danger" className='fw-semibold px-4 py-2 rounded-3 shadow-sm'>Empty Wishlist</Button>
              </div>
              <div className="row g-4">
                {
                  allWishlist.map(item => (
                    <div key={item.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6 d-flex justify-content-center">
                      <Card className='border-0 shadow-sm rounded-4 overflow-hidden h-100' style={{ width: '18rem' }}>
                        <Card.Img variant="top" src={item.image} style={{ height: '200px', objectFit: 'cover' }} />
                        <Card.Body className='d-flex flex-column p-3'>
                          <Card.Title className='fw-bold fs-5 text-dark mb-3'>{item.name}</Card.Title>
                          <h6 className='text-secondary mb-3'>Cuisine: {item.cuisine} </h6>
                          <div className="d-flex gap-2 mt-auto pt-2">
                            <Link to={`/View/${item.id}`} className="btn btn-warning flex-fill fw-semibold rounded-3">View</Link>
                            <Button onClick={() => deleteWishlist(item.id)} variant="info" className='flex-fill fw-semibold rounded-3'>Remove</Button>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))
                }
              </div>
            </div>
          </>
          :
          <div className='d-flex justify-content-center align-items-center flex-column text-center min-vh-100 px-3'>
            <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-7359557-6024626.png" alt="no image" className='img-fluid mb-3' style={{ maxHeight: '300px', objectFit: 'contain' }} />
            <h2 className='fw-bold text-dark'>Your Wishlist Is Empty</h2>
            <p className='text-secondary fs-6'>Looks like you haven't added any recipes yet!</p>
            <Link to={'/'} className='btn btn-primary px-4 py-2 fw-semibold rounded-3 mt-2 mb-5'>Add More</Link>
          </div>
      }
    </div>
  )
}

export default Wishlist
