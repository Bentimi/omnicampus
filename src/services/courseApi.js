import api from "./api";

const addCourse = async (formData) => {
    try {
        const res = await api.post('/course/add', formData)
        const msg = res?.data?.message;
        return res?.data;
    } catch (e) {
        const err = e.response?.data?.message;
        // console.log(err)
        throw new Error(err);
    }
}

const allCourses = async () => {
    try {
        const res = await api.get('/course/')
        const msg = res?.data?.message;
        return res?.data;
    } catch (e) {
        const err = e.response?.data?.message;
        // console.log(err);
        throw new Error(err);
    }
}

const editCourse = async (formData, id) => {
    try {
        // console.log(formData)
        const res = await api.patch(`/course/${id}`, formData)
        const msg = res?.data?.message;
        return res?.data;
    } catch (e) {
        const err = e.response?.data?.message;
        console.log(err)
        throw new Error(err);
    }
}
export {
    addCourse,
    allCourses,
    editCourse
}