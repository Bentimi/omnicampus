import React from 'react'
import FrontCardWrapper from '../../components/id-card/FrontCardWrapper'
import BackCardWrapper from '../../components/id-card/BackCardWrapper'
import { Printer, X } from 'lucide-react'

const IdCard = ({ onClose }) => {
  const handleClose = () => {
    onClose()
  }
  return (
    <div className={`flex flex-col justify-center items-center w-[40em] h-full ${onClose && 'block'}`}> 
        <div className='flex flex-col gap-3 w-full justify-center items-center'>
            <FrontCardWrapper />
            <BackCardWrapper />
        </div>
    <div className='flex space-x-4 justify-end w-full pt-5'>
      <button
      type='button'
      className='border border-blue-800 cursor-pointer text-blue-800 font-semibold text-lg hover:scale-105 flex gap-1 hover:bg-blue-800 hover:text-omni-light p-1.5 w-[7em] justify-center items-center rounded-lg'
      >
       <Printer /> Print
      </button>
      <button
      onClick={handleClose}
      className='border border-red-500 cursor-pointer text-red-500 font-semibold text-lg hover:scale-105 flex gap-1 hover:bg-red-500 hover:text-omni-light p-1.5 w-[7em] justify-center items-center rounded-lg'
      >
       <X /> Close
      </button>
    </div>
    </div>
  )
}

export default IdCard