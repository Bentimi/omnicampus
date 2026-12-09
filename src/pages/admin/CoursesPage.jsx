import { useState } from "react"
import AddEditCourse from "../../components/course/AddEditCourse"
import Modal from "../../components/Modal"


const CoursesPage = () => {
  const [isAddModal, setIsAddModal] = useState(false);
  const [type, setType] = useState('');

  const handleAddModal = () => {
    console.log('Add Modal')
    setType('add')
    setIsAddModal(true)
  }
  return (
   <>
      <div>
      <div>CoursesPage</div>
      <div>
        <button
        type="button"
        onClick={handleAddModal}
        >Add Course</button>
      </div>
      </div>
      
      <Modal
      isOpen={isAddModal}
      onClose={() => setIsAddModal(false)}
      children={<AddEditCourse
      onClose={() => setIsAddModal(false)}
      type={type}
        />}
      />

   </>
  )
}

export default CoursesPage