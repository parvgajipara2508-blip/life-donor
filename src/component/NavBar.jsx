import React from 'react'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <div>
      <div className='bg-[#1e3a8a] text-white flex justify-between items-center '>
        <div className=' logo flex flex-row px-16  '>
          <FavoriteBorderIcon fontSize='large' />
          <Link className='text-3xl' to='/'>Life Donor</Link>
        </div>
        <div className='bars px-16 py-8'>
          <Link className='nav-items text-2xl  ml-16 ' to='/about'>About</Link>
          <Link className='nav-items text-2xl  ml-16' to='donate'>Donate</Link>
          <Link className='nav-items text-2xl ml-16' to='receive'>Receive</Link>
          <Link className='nav-items text-2xl ml-16' to='contact'>Contact</Link>
          <Link className='text-2xl ml-16' to='donate'>Regester Now</Link>
        </div>
      </div>
    </div>
  )
}

export default NavBar
