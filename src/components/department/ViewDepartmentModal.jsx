import { ArrowRight, X } from 'lucide-react'
import React from 'react'
import { formatDate } from '../../services/formatDate'

const ViewDepartmentModal = ({ onClose, data }) => {
    // console.log(data)
    const handleClose = () => {
        onClose()
    }
  return (
    <>
        <div className='w-80 md:w-100 h-fit space-y-2.5'>
            <div className='flex justify-between'>
                <h1 className='font-semibold'>Department Details</h1>
                <button
                type='button'
                onClick={handleClose}
                className='cursor-pointer text-red-500 hover:scale-110 border-red-500 border rounded-lg'
                ><X /></button>
            </div>
            <main className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                    <p className='label'>Faculty Name</p>
                    <h1 className='font-semibold'>{data?.department}</h1>
                </div>
                <div>
                    <p className='label'>Faculty</p>
                    <h1 className='font-semibold'>{data?.faculty?.faculty}</h1>
                </div>
                <div>
                    <p className='label'>Created By</p>
                    <span className='flex gap-2'>
                        <h1 className='font-semibold'>
                           {
                            data?.createdBy ? ( <a href={`user/profile/${data?.createdBy?._id}`} className='flex gap-2'> {data?.createdBy?.first_name} {data?.createdBy?.last_name} <ArrowRight /></a>) : "Not Provided"
                           }
                        </h1>
                    </span>
                </div>
                <div>
                    <p className='label'>Last Updated By</p>
                    <span className='flex gap-2'>
                        <h1 className='font-semibold'>
                            {data?.lastUpdatedBy? (<a href={`user/profile/${data?.lastUpdatedBy?._id}`} className='flex gap-2'>{data?.lastUpdatedBy?.first_name} {data?.lastUpdatedBy?.last_name} <ArrowRight /></a>) : "Not Provided"}
                        </h1>
                    </span>
                </div>
                <div>
                    <p className='label'>Status</p>
                    <span className='flex gap-2'>
                    <h1 className='font-semibold'>{formatDate(data?.createdAt)}</h1>
                    </span>
                </div>
                <div>
                    <p className='label'>Date Created</p>
                    <span className='flex gap-2'>
                        <h1 className={`font-semibold h-8 w-18 flex justify-center items-center ${data?.isActive? 'text-green-500 bg-green-100' : 'text-red-500 bg-red-100'}`}>{data?.isActive? 'Active' : 'Inactive'}</h1>
                    </span>
                </div>
            </main>

            <div className='flex justify-end'>
            <button
                type='button'
                onClick={handleClose}
                className='cursor-pointer font-semibold text-red-500 hover:scale-110'
                >Close</button>
            </div>
        </div>
    </>
  )
}

export default ViewDepartmentModal