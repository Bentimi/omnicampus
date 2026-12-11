import React from 'react'
import { useAuth } from '../../context/AuthContext'

const Design = ({ child }) => {
  const { user } = useAuth();
  return (
    <div>
        <div className='h-[15rem] w-[30rem] rounded-lg shadow-2xl'>
            {child}
        </div>
    </div>
  )
}

export default Design