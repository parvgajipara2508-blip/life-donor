import React from 'react'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';


const HomeFooterText2 = () => {
    return (
        <div>
            <div className='py-8 px-8 bg-blue-950 text-white flex justify-between items-center'>
                <div className=' flex flex-row'>
                    <FavoriteBorderIcon fontSize='large' />
                    <p className='text-3xl' >Life Donor</p>
                </div>
                <div>
                    <p className='text-blue-200 text-xl'>© 2025 Life Donor. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default HomeFooterText2
