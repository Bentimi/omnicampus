import { ArrowRight } from 'lucide-react'
import React from 'react'
import { formatDate } from '../../services/formatDate'

const ViewDepartmentModal = ({ onClose, data }) => {
    console.log(data)
  return (
    <>
        <div className='w-100 h-[28vh]'>
            <div>ViewDepartmentModal</div>
            <main className='grid grid-cols-2 gap-4'>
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
                        <h1 className='font-semibold'>{data?.createdBy?.first_name} {data?.createdBy?.last_name}</h1>
                        <a href={`user/profile/${data?.createdBy?._id}`}><ArrowRight /></a>
                    </span>
                </div>
                <div>
                    <p className='label'>Last Updated By</p>
                    <span className='flex gap-2'>
                        <h1 className='font-semibold'>{data?.lastUpdatedBy?.first_name} {data?.lastUpdatedBy?.last_name}</h1>
                        <a href={`user/profile/${data?.lastUpdatedBy?._id}`}><ArrowRight /></a>
                    </span>
                </div>
                <div>
                    <p className='label'>Status</p>
                    <span className='flex gap-2'>
                    <h1 className='font-semibold'>{formatDate(data?.createdAt)}</h1>
                    </span>
                </div>
                <div>
                    <p className='label'>Status</p>
                    <span className='flex gap-2'>
                        <h1 className={`font-semibold h-8 w-18 flex justify-center items-center ${data?.isActive? 'text-green-500 bg-green-100' : 'text-red-500 bg-red-100'}`}>{data?.isActive? 'Active' : 'Inactive'}</h1>
                    </span>
                </div>
            </main>
        </div>
    </>
  )
}

export default ViewDepartmentModal