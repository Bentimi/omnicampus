import React from 'react'
import { useAuth } from '../../context/AuthContext'

const Design = ({ child }) => {
  const { user } = useAuth();
  return (
    <div>
        <div className='h-[16rem] w-[30rem] rounded-lg shadow-2xl bg-radial-[at_50%_55%] via-omni-accent/50 to-omni-accent 00 h-full rounded-lg'>
            {child}
        </div>
    </div>
  )
}

export default Design