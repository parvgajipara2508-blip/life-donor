import React from 'react'
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';

const HomeFooterText = () => {
    return (
        <div>
            <div className='py-20 px-12  bg-blue-900 text-white flex justify-between'>
                <div >
                    <h3 className='text-5xl mb-8 font-bold'>Need More Information?</h3>
                    <p className='text-blue-100 text-xl'> New team is here to answer your question aboue orgen donation and receving. <br />Contact us 24/7</p>
                </div>
                <div className='text-center flex flex-row items-center space-x-4'>
                    <div>
                        <LocalPhoneOutlinedIcon sx={{ fontSize: 50 }} />
                    </div>
                    <div>
                        <p className='text-xl mb-2 text-blue-200 flex items-start'>Emergancy Hotline</p>
                        <h3 className='text-3xl font-bold'>1-800-DONATE</h3>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default HomeFooterText
