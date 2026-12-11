import React from 'react'
import Design from './Design'
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';

const FrontView = () => {
  const { user } = useAuth();
  console.log(user)
  return (
    <>
        <div className='h-[17rem]'>
          <div className='w-full h-20 bg-blue-950 rounded-t-lg p-3 flex justify-between items-center'>
            <div className='flex space-x-1 items-center'>
            <img src={logo} className='h-30 w-20 object-center' loading='lazy' alt="logo" srcset="" />
            <h1 className='font-semibold text-omni-light text-xl text-end capitalize'>
              OmniCampus Institute
            </h1>
            </div>
            <div className='flex flex-col justify-start w-40'>
              <h1 className='font-semibold text-omni-light text-sm'>{user?.last_name} {user?.first_name.length>10? user?.first_name.slice(0, 1) : user?.first_name}.</h1>
              <h1 className='font-bold text-omni-light uppercase'>{user?.role === 'student'?  'student' : 'staff'} </h1>
            </div>
          </div>
          <div>
            <h1 className='uppercase text-center font-bold'>{user?.role === 'student'?  'student' : 'staff'} Identity Card</h1>
          </div>
          <div className='p-3 flex justify-between'>
            <div>
              <img src={logo} className='h-40 w-30' />
            </div>
            <div className='space-y-1 space-x-2 py-1 grid grid-cols-2'>
              <div>
              <label htmlFor="" className='font-bold'>First Name</label>
              <h1 className='font-semibold capitalize'>{user?.first_name}</h1>
              </div>
              <div>
              <label htmlFor="" className='font-bold'>Last Name</label>
              <h1 className='font-semibold capitalize'>{user?.last_name}</h1>
              </div>
              <div>
              <label htmlFor="" className='font-bold'>Faculty</label>
              <h1 className='font-semibold capitalize'>{user?.department?.faculty?.faculty}</h1>
              </div>
              <div>
              <label htmlFor="" className='font-bold'>Department</label>
              <h1 className='font-semibold capitalize'>{user?.department?.department}</h1>
              </div>
              <div>
              <label htmlFor="" className='font-bold'>Status</label>
              <h1 className='font-semibold capitalize'>{user?.role === 'student'?  'student' : 'staff'}</h1>
              </div>
              <div>
              <label htmlFor="" className='font-bold'>Reg Id</label>
              <h1 className='font-semibold capitalize'>{user?._id.slice(0,7)+'...'+user?._id.slice(-7)}</h1>
              </div>
            </div>
          </div>
          </div>
    </>
  )
}

export default FrontView