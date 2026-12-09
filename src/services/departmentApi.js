import api from "./api";


const addDepartment = async (formData) => {
    try {
        const res = await api.post('/department/add', formData);
        const msg = res?.data?.message;
        return res?.data;
    } catch (e) {
        const err = e.response?.data?.message;
        // console.log(err);
        throw new Error(err);
    }
}

const allDepartment = async () => {
    try {
        const res = await api.get('/department/');
        const msg = res?.data?.message;
        return res?.data;
    } catch (e) {
        const err = e.response?.data?.message;
        // console.log(err);
        throw new Error(err);
    }
}

const editDepartment = async (departmentId, formData) => {
    try {
        const res = await api.put(`/department/${departmentId}`, formData);
        const msg = res?.data?.message;
        return res?.data;
    } catch (e) {
        const err = e.response?.data?.message;
        // console.log(err);
        throw new Error(err);
    }
}

const departmentStatus = async (departmentId) => {
    try {
        const res = await api.patch(`/department/${departmentId}`);
        const msg = res?.data?.message;
        return res?.data;
    } catch (e) {
        const err = e.response?.data?.message;
        // console.log(err);
        throw new Error(err);
    }
}
export {
    addDepartment,
    allDepartment,
    editDepartment,
    departmentStatus
}