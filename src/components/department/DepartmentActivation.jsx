import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query"
import { departmentStatus } from "../../services/departmentApi"
import { toast } from "react-toastify"
import Spinner from "../Spinner"
import { Ban, CheckCircle, TriangleAlert } from "lucide-react"

const DepartmentActivation = ({ onClose, data }) => {
    console.log(data)

    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn: (departmentId) => departmentStatus(departmentId),
        onSuccess: async (res) => {
            queryClient.invalidateQueries({ 
                queryKey: ['department']
             })
             toast.success(res?.message)
             onClose()
        },
        onError: (err) => {
            toast.error(err?.message)
        }
    })

    const handleBtn = (facultyId) => {
        mutation.mutate(facultyId)
    }

    const handleClose = () => {
        onClose()
    }
  return (
    <>
    <div className="space-y-4">
        <div className='flex justify-center items-center text-red-600'>
            <TriangleAlert size={70} />
        </div>
        <div>
            <h1>Are you sure you want to {data?.isActive? 'deactivate' : 'activate'} <b>{data?.department}</b></h1>
        </div>
    <div className="flex items-center justify-center gap-2">
    <button type="button"
    disabled={mutation.isPending}
    onClick={handleClose}
    className="border border-blue-800 w-full p-2 rounded-lg cursor-pointer transition-colors hover:bg-blue-800 text-blue-800 hover:text-white font-semibold ease-in-out delay-100"
    >Close</button>
        <button type="button"
        disabled={mutation.isPending}
        onClick={() => handleBtn(data?._id)}
        className={`border w-full p-2 rounded-lg cursor-pointer transition-colors font-semibold transition-colors ease-in-out delay-100 ${data?.isActive? 'hover:bg-red-600 text-red-600 hover:text-white' : 'hover:bg-green-800 text-green-800 hover:text-white'} flex item-center gap-2 justify-center font-semibold`}
        >{mutation.isPending && (<Spinner />)}{mutation.isPending? `${data?.isActive? 'Deactivating...' : 'Activating...'}` : <div>
            {data?.isActive? (<span className="flex items-center justify-center gap-2">
            <Ban size={20} /> Deactivate
            </span>) : (<span className="flex items-center justify-center gap-2"><CheckCircle size={20} /> Activate</span>)}
        </div>
        }</button>
    </div>
    </div>
    </>
  )
}

export default DepartmentActivation