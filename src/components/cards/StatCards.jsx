import React from 'react'

const StatCards = ({title, icon, number, text, color}) => { 
  return (
    <>
      <div className='flex justify-between w-[16em] h-30 shadow-lg dark:shadow-omni-light/5 dark:border-gray-800 dark:border p-3 bg-white dark:bg-omni-navy rounded-lg gap-2'>
        <div className={`flex justify-center items-center ${color} h-12 w-12 p-1 text-xl rounded-full`}>
          {icon}
        </div>
        <div className='flex flex-col items-center gap-4'>
          <h1 className='font-semibold text-xl dark:text-omni-light'>{title}</h1>
          <h1 className={`flex justify-end items-center text-3xl text-clip font-bold ${text}`}>{number}</h1>
        </div>
      </div>

      <div className='hidden flex-col justify-between w-full h-30 shadow-lg dark:shadow-omni-light/5 dark:border-gray-800 dark:border p-3 bg-white dark:bg-omni-navy rounded-lg gap-2'>
        <div>
        <h1 className='font-semibold text-xl dark:text-omni-light'>{title}</h1>
        </div>
        <div className='flex justify-between'>
        <div className='hidden'>
          {icon}
        </div>
        <div>
          <h1 className={`flex justify-end items-center text-3xl text-clip font-bold ${text}`}>{number}</h1>
        </div>
        </div>
      </div>
    </>
  )
}

export default StatCards