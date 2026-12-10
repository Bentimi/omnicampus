import { X } from "lucide-react"
import { formatDate } from "../../services/formatDate"
import Modal from "../Modal"
import AddEditCourse from "./AddEditCourse"
import { useState } from "react"
import { QueryClient } from "@tanstack/react-query"


const ViewCourseDetails = ({ onClose, courseData }) => {
    const handleClose = () => {
        onClose()
    }
  return (
    <>
        <div className="w-100 md:w-[30rem]">
        <div className="flex justify-between py-1">
            <h1 className="font-semibold">Course Details</h1>
            <button
            type="button"
            onClick={handleClose}
            className="border border-red-500 text-red-500 rounded-lg hover:scale-105 cursor-pointer"
            >
                <X />
            </button>
        </div>
        <main className="grid grid-cols-1 md:grid-cols-2 gap-2 py-2">
            <div>
                <label htmlFor="" className="label">Course Title</label>
                <h1 className="font-semibold">{courseData?.title}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Course Code</label>
                <h1 className="font-semibold">{courseData?.code}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Facculty</label>
                <h1 className="font-semibold">{courseData?.faculty?.faculty}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Department</label>
                <h1 className="font-semibold">{courseData?.department?.department}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Created By</label>
                <h1 className="font-semibold">
                <a href={`/user/profile/${courseData?.createdBy?._id}`}>{courseData?.createdBy?.last_name} {courseData?.createdBy?.first_name}</a>
                </h1>
            </div>
            <div>
                <label htmlFor="" className="label">Last Updated By</label>
                <h1 className="font-semibold">{courseData?.lastUpdatedBy? <span>
                    <a href={`/user/profile/${courseData?.lastUpdatedBy?._id}`}>
                    {courseData?.lastUpdatedBy?.last_name} {courseData?.lastUpdatedBy?.first_name}
                    </a>
                </span> : 'Not Provided'}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Created At</label>
                <h1 className="font-semibold">{formatDate(courseData?.createdAt)}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Updated At</label>
                <h1 className="font-semibold">{formatDate(courseData?.updatedAt)}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Lecturer In-charge</label>
                <h1 className="font-semibold">{courseData?.leturerInCharge ?? "Not Provided"}</h1>
            </div>
            <div>
                <label htmlFor="" className="label">Status</label>
                <h1 className={`font-semibold w-18 p-1 text-center ${courseData?.isActive? 'text-green-500 bg-green-100' : 'text-red-500 bg-red-100'}`}>{courseData?.isActive? 'Active' : 'Inactive'}</h1>
            </div>
        </main>
        <div className="flex justify-end items-center py-1">
            <button
                type="button"
                onClick={handleClose}
                className="text-red-500 font-semibold hover:scale-105 cursor-pointer"
            >
                Close
            </button>
        </div>
        </div>
    </>
  )
}

export default ViewCourseDetails