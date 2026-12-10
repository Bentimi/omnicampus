import { useEffect, useState } from 'react'
import AddEditModal from '../../components/department/AddEditModal'
import Modal from '../../components/Modal';
import TableWrapper from '../../components/Table/TableWrapper';
import { useQuery } from '@tanstack/react-query';
import { allDepartment } from '../../services/departmentApi';
import { formatDate } from '../../services/formatDate';
import { AlertTriangle, CheckCircle2Icon, Edit2Icon, Eye, Plus, Sigma, XCircleIcon } from 'lucide-react';
import StatCards from '../../components/cards/StatCards';
import DepartmentActivation from '../../components/department/DepartmentActivation';
import ViewDepartmentModal from '../../components/department/ViewDepartmentModal';

const DepartmentPage = () => {
  const [isAddEditModal, setIsAddEditModal] = useState(false);
  const [status, setStatus] = useState(null);
  const [isDepartment, setIsDepartment] = useState(null);
  const [isDepartmentItem, setIsDepartmentItem] = useState(null);
  const [isActivation, setIsActivation] = useState(false);
  const [isVeiwDetails, setIsViewDetails] = useState(null);

  const columnHeaders = ['S/N', 'Name', 'Status', 'CreatedAt','Actions'];
  const tableKeys = ['sn', 'name', 'status', 'createdAt', 'actions'];
  const statusFilterOptions = ['all', 'active', 'inactive']

  const { data: departmentData, isLoading, isPending } = useQuery({
    queryKey: ['department'],
    queryFn: () => allDepartment()
  })


  useEffect(() => {
    if (departmentData) {
      setIsDepartment(departmentData?.data)
    }
  }, [departmentData])

  // console.log(isDepartment) 
  const department_Data = isDepartment?.departments || []
  // console.log(department_Data)


  const handleAddModal = () => {
    setIsAddEditModal(true)
    setStatus('add')
  }

  const handleEdit = (data) => {
    setStatus('edit')
    setIsAddEditModal(true)
    setIsDepartmentItem(data)
    // console.log(isDepartmentItem)
  }

  const handleStatus = (data) => {
    setIsActivation(true)
    setIsDepartmentItem(data)
  }

  const handleView = (data) => {
    setIsViewDetails(true)
    setIsDepartmentItem(data)
  }

  const tableData = department_Data.map((d, i) => ({
    sn: i + 1,
    name: d?.department,
    isActive: d?.isActive,
    status: (
      <p className={`${d?.isActive? 'bg-green-100 dark:bg-green-200 text-green-500' : 'bg-red-100 dark:bg-red-200 text-red-500'} w-[5em] flex justify-center items-center rounded-full font-bold text-sm`}>
        {
          d?.isActive ? 'Active' : 'Inactive'
        }
      </p>
    ),
    createdAt: formatDate(d?.createdAt, 'date'),
    actions: (
        <div className='flex gap-1 justify-center items-center'>
          <button 
          onClick={() => handleEdit(d)}
          type="button"
          className='cursor-pointer text-blue-400 hover:bg-blue-100 p-1 rounded-lg'
          >
            <Edit2Icon size={18} />
          </button>
          <button 
          onClick={() => handleStatus(d)}
          type="button"
          className={`cursor-pointer p-1 rounded-lg ${d?.isActive? 'text-green-400 hover:bg-green-100' : 'text-red-400 hover:bg-red-100'}`}
          >{d?.isActive? <CheckCircle2Icon size={18} /> : <XCircleIcon size={18} />} </button>
           <button 
          onClick={() => handleView(d)}
          type="button"
          className='cursor-pointer text-gray-500 hover:bg-gray-100 p-1 rounded-lg'
          ><Eye size={18} /></button>
        </div>
      )
  }))
  return (
    <>
    <div className='p-6 flex flex-col space-y-6'>
      <div className='flex justify-center lg:justify-start'>
      <div className='flex flex-wrap space-x-2.5 space-y-2.5'>
        <StatCards
        number={isDepartment?.activeTotal} text='text-green-800' 
        icon={<CheckCircle2Icon color='green'/>} title='Active' color='bg-green-50'
        />
        <StatCards
        number={isDepartment?.inActiveTotal} text='text-red-600' 
        icon={<AlertTriangle color='red'/>} title='Inactive' color='bg-red-50'
        />
       <StatCards
        number={isDepartment?.total} text='text-blue-600' 
        icon={<Sigma color='blue'/>} title='Total' color='bg-blue-50'
        />
      </div>
      </div>

      <div className='flex justify-end items-center'>
        <button 
        className='h-12 w-fit p-1 border rounded-lg border-blue-900 text-blue-900 font-semibold transition-colors ease-in-out duration-700 delay-150 cursor-pointer hover:bg-blue-900 hover:text-omni-light flex items-center justify-center gap-1 text-sm lg:text-lg'
        type="button"
        onClick={handleAddModal}
        > <span><Plus size={18} /></span> <span className='flex'>Add Department</span></button>
      </div>

      <TableWrapper 
      header={columnHeaders}
      keys={tableKeys}
      tableData={tableData} 
      loading={isLoading} 
      filter={statusFilterOptions}
      />
    </div>
      <Modal
        isOpen={isAddEditModal}
        onClose={() => setIsAddEditModal(false)}
        children={<AddEditModal
        onClose={() => setIsAddEditModal(false)}  
        status={status}
        data={isDepartmentItem}
        />}
      />
      <Modal 
      isOpen={isActivation}
      onClose={() => setIsActivation(false)}
      children={<DepartmentActivation 
      onClose={() => setIsActivation(false)}
      data={isDepartmentItem}
      />}
      />

      <Modal 
      isOpen={isVeiwDetails}
      onClose={() => setIsViewDetails(false)}
      children={<ViewDepartmentModal 
      onClose={() => setIsViewDetails(false)}
      data={isDepartmentItem}
      />}
      />
    </>
  )
}

export default DepartmentPage