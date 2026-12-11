import React from 'react'
import Design from './Design'
import { useAuth } from '../../context/AuthContext';

const FrontView = () => {
  const { user } = useAuth();
  return (
    <>
        <div className='bg-radial-[at_50%_55%] via-omni-accent/50 to-omni-accent 00 h-full'>
          <div className='p-3'>
            <div className='space-y-1'>
              <div>
              <label htmlFor="" className='font-bold'>Name</label>
              <h1 className='font-semibold capitalize'>{user?.first_name} {user?.last_name}</h1>
              </div>
              <div>
              <label htmlFor="" className='font-bold'>Role</label>
              <h1 className='font-semibold capitalize'>{user?.role}</h1>
              </div>
            </div>
          </div>
          </div>
    </>
  )
}

export default FrontView