import React from 'react'

function NotFound() {
  return (
    <div className='container mt-5 text-center ' >
      <div className=' m-auto' style={{height:'200px'}}>
        <h1><i className='fas fa-face-frown'></i></h1>
        <h1 >Oops!! Page not Found..</h1>
        <p className="text-muted">The Page you are looking for doesn't exist</p>
      </div>
    </div>
  )
}

export default NotFound
