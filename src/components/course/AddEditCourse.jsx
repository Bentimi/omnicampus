import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Edit2, Plus, PlusCircle, Save, X } from 'lucide-react'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form';
import { addCourse } from '../../services/courseApi';
import { toast } from 'react-toastify';
import { getFaculties } from '../../services/facultyApi';

const AddEditCourse = ({ onClose, type }) => {

    const [isFaculty, setIsFaculty] = useState(null);

    const { data: facultyData } = useQuery({
        queryKey: ['faculty'],
        queryFn: () => getFaculties()
    })


    useEffect(() => {
        if (facultyData) {
            setIsFaculty(facultyData?.data)
        }
    }, [facultyData])

    console.log(isFaculty)

    const { register, handleSubmit, reset, watch, formState: {
        isLoading, isSubmitting, isSubmitted, errors
    } } = useForm({
        mode: 'onChange',
        defaultValues: {
            title: "",
            code: "",
            department: "",
            faculty: "",
            isActive: false
        }
    })

    const facultyRegister = register('faculty', {
        required:'Field is required'
    })

    const facultyValue = watch('faculty');

    const fac = isFaculty?.faculty.map((item) => (
        console.log(item.faculty)
    ))

    // const selectedDepartment = isFaculty?.faculty?.find((item) => item._id === user?.department?.faculty)

    const availableDepartment = isFaculty?.faculty?.find((item) => item.faculty === facultyValue)

    useEffect(() => {
        if (type === 'edit') {
            reset({
                title: "",
                code: "",
                department: "",
                faculty: "",
                isActive: false
            })
        } else {
            reset({
                title: "",
                code: "",
                department: "",
                faculty: "",
                isActive: false
            })
        }
    }, [type, reset])

    const handleClose = () => {
        onClose()
        reset()
    }

    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: (FormData) => type === 'add' && addCourse(FormData),
        onSuccess: (res) => {
            // queryClient.invalidateQueries({ queryKey: ['course'] })
            toast.success(res?.message)
            handleClose()
          },
          onError: (e) => {
                    toast.error(e?.message)
          }
    })

    const onSubmit = (formData) => {
        mutation.mutate(formData)
    }


    const fields = [
        {name: 'title', label: 'course title', inpType: 'text'},
        {name: 'code', label: 'course code', inpType: 'text'}
    ]

  return (
    <div className='w-80 md:w-100'>
        <div className='flex justify-between py-3'>
            <h1 className='capitalize flex gap-1 font-semibold'> {type === 'add'? <PlusCircle /> : <Edit2 />}{type} course</h1> 
            <button 
            type='button'
            onClick={handleClose}
            className='border border-red-500 text-red-500 rounded-lg hover:scale-105 cursor-pointer'
            >
                <X />
            </button>
            </div>
            <main className='py-2'>
                <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <div>
                        {
                            fields.map((item) => (
                                <div key={item.name}>
                                    <label htmlFor={item.name} className='label capitalize'>{item.label}</label>

                                    <div className={`${errors?.[item.name]? 'error-input' : 'input-border'} bg-white`}>
                            <span className='input-container'>
                                            <input type={item.inpType} 
                                            name={item.name} id={item.name} className='off-modal-input' 
                                            placeholder={`Enter ${item.label}`} 
                                            {...register(item.name, {
                                                required: 'Field is required', setValueAs: (value) => (typeof value === 'string' ? value.trim() : value.trim())
                                            })}
                                            />
                                        </span>
                                    </div>
                                {errors?.[item.name]?.message && (<small className='error'>{errors[item.name].message}</small>)}
                                </div>
                            ))
                        }
                    </div>

                    <div className='flex flex-col gap-2'>
            <label htmlFor="faculty" className='label'>Faculty</label>
            <select className={`dark:bg-omni-light border-2 border-gray-300 h-10 p-2 rounded-lg transition-colors duration-200 focus:outline-none cursor-pointer ${errors?.faculty ? 'error-input' : 'focus:ring-omni-accent/20 focus:border-omni-accent'}`} name='faculty' 
                    {...facultyRegister}
                    onChange={(e) => {
                        facultyRegister.onChange(e);
                        resetField('department', { defaultValue: '' })
                    }}
            disabled={mutation.isPending} 
            >
              <option value=''>Select an option</option>
              {
                isFaculty?.faculty.map((d, i) => (
                    <option key={i}>{d?.faculty}</option>
                ))
              }
              {/* {
                isFaculty?.faculty.map((d,i) => (
                  <option value={d?.faculty} key={i}>{d?.faculty}</option>
                ))
              } */}
            </select>
            {errors?.faculty?.message && ( <small className='error'>{errors?.faculty?.message}</small>)}
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor="department" className='label'>Department</label>
            <select className={`dark:bg-omni-light border-2 border-gray-300 h-10 p-2 rounded-lg transition-colors duration-200 focus:outline-none cursor-pointer disabled:bg-gray-50 disabled:cursor-not-allowed ${errors?.faculty ? 'error-input' : 'focus:ring-omni-accent/20 focus:border-omni-accent'}`} name='department' 
                    {...register('department', {
                      required: 'Field is required'
                    })}
            disabled={mutation.isPending || !facultyValue} 
            >
              <option value=''>Select an option</option>
              {
                availableDepartment?.departments?.map((d) => (
                  <option value={d?.department} key={d?._id}>{d?.department}</option>
                ))
              }
            </select>
            {errors?.department?.message && ( <small className='error'>{errors?.department?.message}</small>)}
          </div>
                </div>

                <div className='flex items-center justify-between gap-2 py-2'>
                <button 
                type='button'
                onClick={handleClose}
                className='text-red-500 hover:bg-red-500 ease-in-out transition-colors delay-150 hover:text-white font-semibold cursor-pointer border w-full flex items-center justify-center rounded-lg py-1 gap-2 text-lg'>
                   <X /> Close
                </button>
                <button 
                type='submit'
                className='text-green-800 hover:bg-green-800 ease-in-out transition-colors delay-150 hover:text-white font-semibold cursor-pointer border w-full flex gap-2 items-center justify-center rounded-lg py-1 text-lg'>
                    <Save /> Save
                </button>
            </div>
                </form>
            </main>
            
        </div>
  )
}

export default AddEditCourse