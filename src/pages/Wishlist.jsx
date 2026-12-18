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
    <div>
      <Header />
      {
        allWishlist.length > 0 ?
          <>
            <div className='d-flex justify-content-end me-3 my-3'>
              <Button onClick={removeWishlist} variant="info">Empty wishlist</Button>
            </div>
            <div className="row mt-3 p-3">
              {
                allWishlist.map(item => (
                  <div key={item.id} className="col-lg-3 mb-5">
                    <Card style={{ width: '18rem' }}>
                      <Card.Img variant="top" src={item.image} />
                      <Card.Body>
                        <Card.Title>{item.name}</Card.Title>
                        <h5>Cuisine: {item.cuisine}</h5>
                        <div className="d-flex gap-2 mt-3">
                          <Link to={`/View/${item.id}`} className="btn btn-warning">View</Link>
                          <Button onClick={() => deleteWishlist(item.id)} variant="info">Remove</Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </div>
                ))
              }
            </div>
          </>
          :
          <div className='d-flex justify-content-center align-items-center flex-column'>
            <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-7359557-6024626.png" alt="no image" />
            <h2>Your Wishlist Is Empty</h2>
            <Link to={'/'} className='btn btn-primary mb-5 mt-2'>Add More</Link>
          </div>
      }
    </div>
  )
}

export default Wishlist
