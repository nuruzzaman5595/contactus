import React from 'react'

const Navbar = () => {
  return (
       <div className='w-full max-w-md mx-auto place-items-center  h-screen flex flex-col justify-center gap-5 bor'der-2 border-gray-300>
        <div className='text-3xl font-bold shadow-lg'>Login Form</div>
        <div className='space-y-4'>
          <input type="Name" placeholder='Name'/> <br />
          <input type="Email" placeholder='Email'/> <br />
          <input type="Password" placeholder='Password'/> <br />
        </div>
        <div>
          <button className='bg-green-600 text-2xl text-white  bg-red-800 logged-in'>Login</button>
        </div>

    </div>
  )
}

export default Navbar

