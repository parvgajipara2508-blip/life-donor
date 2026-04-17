import React from 'react'
import PsychologyOutlinedIcon from '@mui/icons-material/PsychologyOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';

const HomeCards = () => {
    return (
        <div>
            <div>
                <div className='py-24 px-14 w- '>
                    <h1 className='text-4xl text-blue-900 font-bold mb-12 text-center '>Organs & Tissues for Donation</h1>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 '>
                        <div className='p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all '>
                            <PsychologyOutlinedIcon sx={{ fontSize: 84 }} className='mb-4 text-blue-600' />
                            <h3 className='text-2xl text-blue-900 font-semibold mb-2'>Brain Tissue</h3>
                            <p className='text-gray-500 text-xl leading-relaxed'>
                                vital for research and <br />
                                understanding neurological condition


                            </p>
                        </div>
                        <div className='p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all '>
                            < FavoriteBorderOutlinedIcon sx={{ fontSize: 84 }} className='mb-4 text-blue-600' />
                            <h3 className='text-2xl text-blue-900 font-semibold mb-2'>Heart</h3>
                            <p className='text-gray-500 text-xl leading-relaxed'>
                                Life-saving for those with
                                serve heart faliur



                            </p>
                        </div>
                        <div className='p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all '>
                            <SettingsOutlinedIcon sx={{ fontSize: 84 }} className='mb-4 text-blue-600' />
                            <h3 className='text-2xl text-blue-900 font-semibold mb-2'>Lunges</h3>
                            <p className='text-gray-500 text-xl leading-relaxed'>
                                vital for research and  understanding neurological condition



                            </p>
                        </div>
                        <div className='p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all '>
                            <VpnKeyOutlinedIcon sx={{ fontSize: 84 }} className='mb-4 text-blue-600' />
                            <h3 className='text-2xl text-blue-900 font-semibold mb-2'>Kidneys</h3>
                            <p className='text-gray-500 text-xl leading-relaxed'>
                                Most commanly needed organ for <br /> transplation



                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomeCards
