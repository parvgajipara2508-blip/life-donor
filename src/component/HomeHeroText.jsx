import React from 'react'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Link } from 'react-router-dom';


const HomeHeroText = () => {
    return (
        <div>
            <div className=' '>
                <div className=' relative h-200 w-screen  ' >
                    <img className='object-cover w-full h-full ' src="https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80" alt="" />
                    <div className='absolute top-0 pt-44 pl-16  text-white text-[4vw] leading-tight'>
                        <p>Give the Gift of Life</p>
                        <p>Through Organ Donation</p>
                        <div className='text-[1.5vw] mt-12'>
                            <p>One organ donor can save up to eight lives and enhance the lives of up to</p>
                            <p>75 people. Join us in making a difference.</p>
                        </div>
                        <div className='buttons mt-16 w-fit flex space-x-4 '>
                            <div className=' bg-blue-500 text-2xl rounded-full px-8 py-3 hover:bg-blue-600 transition-all  '>

                                <Link to='/donate'>Become a Donor   </Link>
                                <Link className='ml-3' to='/donate'><ArrowForwardIosIcon />  </Link>
                            </div>
                            <div className='  text-2xl bg-white text-blue-900 hover:bg-blue-50 transition-all  rounded-full px-8 py-3 ml   '>

                                <Link to='/donate'>Need a Organ?   </Link>

                            </div>

                        </div>
                    </div>

                </div>


            </div>
        </div>
    )
}

export default HomeHeroText
