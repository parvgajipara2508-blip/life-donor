import React from 'react'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import VolunteerActivismOutlinedIcon from '@mui/icons-material/VolunteerActivismOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const HomeMiddleText = () => {
    return (
        <div className='py-12 bg-[#eff6ff]'>
            <div className='flex flex-row items-center text-center justify-around  '>
                <div>
                    <PeopleAltOutlinedIcon sx={{ fontSize: 72 }} className=' text-blue-600 mb-4 ' />
                    <h3 className='text-5xl mb-2 font-bold text-blue-900'>100K+</h3>
                    <p className='text-blue-700 text-2xl '>Pepole waiting for organs</p>
                </div>
                <div>
                    <VolunteerActivismOutlinedIcon sx={{ fontSize: 72 }} className=' text-blue-600 mb-4 ' />
                    <h3 className='text-5xl mb-2 font-bold text-blue-900'>39K</h3>
                    <p className='text-blue-700 text-2xl '>Transplants performed last year </p>
                </div>
                <div>
                    <AccessTimeIcon sx={{ fontSize: 72 }} className=' text-blue-600 mb-4 ' />
                    <h3 className='text-5xl mb-2 font-bold text-blue-900'>17</h3>
                    <p className='text-blue-700 text-2xl '>People die daily waiting for organs</p>
                </div>

            </div>
        </div>
    )
}

export default HomeMiddleText
