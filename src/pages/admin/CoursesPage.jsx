import { useState } from "react"
import AddEditCourse from "../../components/course/AddEditCourse"
import Modal from "../../components/Modal"
import { AlertCircle, AlertTriangle, BookCheck, BookOpen, CheckCircle2Icon, Edit2Icon, Eye, Plus, SigmaIcon, XCircleIcon } from "lucide-react";
import TableWrapper from "../../components/Table/TableWrapper";
import { useQuery } from "@tanstack/react-query";
import { allCourses } from "../../services/courseApi";
import { useEffect } from "react";
import { formatDate } from "../../services/formatDate";
import ViewCourseDetails from "../../components/course/ViewCourseDetails";
import StatCards from "../../components/cards/StatCards";


const CoursesPage = () => {
  const [isAddModal, setIsAddModal] = useState(false);
  const [type, setType] = useState('');
  const [courses, setCourses] = useState(null)
  const [courseDetails, setCourseDetails] = useState(null);
  const [isViewCourse, setIsViewCourse] = useState(false);

  const columnHeaders = ['S/N', 'Course', 'Code', 'Status', 'CreatedAt','Actions'];
  const tableKeys = ['sn', 'course', 'code', 'status', 'createdAt', 'actions'];
  const statusFilterOptions = ['all', 'active', 'inactive']

  const { data: courseData, isLoading } = useQuery({
    queryKey: ['courses'],
    queryFn: () => allCourses()
  })

  useEffect(() => {
    if (courseData) {
      setCourses(courseData?.data)
    }
  }, [courseData])

  // console.log(courses)
  const course_Data = courses?.courses || []

  const handleAddModal = () => {
    setType('add')
    setIsAddModal(true)
  }

  const handleEditModal = (data) => {
    setType('edit')
    setIsAddModal(true)
    setCourseDetails(data)
  }

  const handleView = (data) => {
    setIsViewCourse(true)
    setCourseDetails(data)
  }

  const tableData = course_Data.map((d, i) => ({
    sn: i + 1,
    course: d?.title,
    code: d?.code,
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
    <div className="flex gap-1 justify-center items-center">
      <button
          type="button"
          className='cursor-pointer text-blue-400 hover:bg-blue-100 p-1 rounded-lg'
          onClick={() => handleEditModal(d)}
        >
        <Edit2Icon size={18} />
      </button>
      <button 
          onClick={() => handleView(d)}
          type="button"
          className='cursor-pointer text-gray-500 hover:bg-gray-100 p-1 rounded-lg'
        >
        <Eye size={18} />
      </button>
    </div>
  )
  }))
  return (
   <>
      <div className="p-6 space-y-6">
      <div className="flex justify-center lg:justify-start">
      <div className="flex flex-wrap space-x-2.5 space-y-2.5">
        <StatCards
        icon={<BookOpen color='green' />} color='bg-green-100' title='Active Courses' number={courses?.active} text="text-green-600"
        />
        <StatCards
        icon={<AlertTriangle color='red' />} color='bg-red-100' title='Inactive Courses' number={courses?.inActive} text="text-red-600"
        />
        <StatCards
         icon={<SigmaIcon color='blue' />} color='bg-blue-100' title='Total Courses' number={courses?.total} text="text-blue-600"
        />
      </div>
      </div>
      <div className="flex justify-end">
        <button
        type="button"
        onClick={handleAddModal}
        className='h-12 w-40 p-1 border rounded-lg border-blue-900 text-blue-900 font-semibold transition-colors ease-in-out duration-700 delay-150 cursor-pointer hover:bg-blue-900 hover:text-omni-light flex items-center justify-center gap-1 text-sm lg:text-lg'
        >
          <span><Plus size={18} /></span> <span className='flex'>Add Course</span>
        </button>
      </div>
      </div>

      <div className="p-3">
        <TableWrapper 
        header={columnHeaders}
        keys={tableKeys}
        filter={statusFilterOptions}
        tableData={tableData}
        loading={isLoading}
        />
      </div>
      
      <Modal
      isOpen={isAddModal}
      onClose={() => setIsAddModal(false)}
      children={<AddEditCourse
      onClose={() => setIsAddModal(false)}
      type={type}
      courseData={courseDetails}
        />}
      />

      <Modal
      isOpen={isViewCourse}
      onClose={() => setIsViewCourse(false)}
      children={<ViewCourseDetails
      onClose={() => setIsViewCourse(false)}
      courseData={courseDetails}
        />}
      />

   </>
  )
}

export default CoursesPage