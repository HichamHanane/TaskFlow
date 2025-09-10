import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { router } from '@inertiajs/react';
import './EditTask.css'
import { IoIosClose } from "react-icons/io";
import { toast } from 'sonner';



const schema = yup.object().shape({
    title: yup.string().required("title is required"),
    description: yup.string().required("Decription is required"),
});


function EditTask({ task ,handleClosePopup}) {

    const { register, handleSubmit, formState: { errors ,isDirty} } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            title: task?.title,
            description: task?.description,
        }
    });
    let [isLoading, setIsloading] = useState(false)

    const onSubmit = async (data) => {
        console.log("Data :", data);

        try {
            setIsloading(true)
            let response = await axios.put(`/tasks/${task?.id}`, data);
            console.log("Response :", response);

            if (response.status == 200 && response.statusText == "OK") {
                setIsloading(false)
                handleClosePopup()
                toast.success(response.data.message)
                router.visit('/tasks')
            }

        } catch (error) {
            console.log("Error while adding a new user :", error);
            setIsloading(false)
        }



    };
    return (
        <div className="form-container">
            <div className="form-card">
                <div className='form_header'>
                    <h2>Edit task</h2>
                    <IoIosClose className='close-btn-form' onClick={handleClosePopup} />
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>

                    <div className="input-group">
                        <label htmlFor="title">Title</label>
                        <input
                            type="text"
                            id="title"
                            {...register("title")}
                        />
                        {errors.title && <p className="error-message">{errors.title.message}</p>}
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Description</label>
                        <textarea {...register("description")}></textarea>

                        {errors.description && <p className="error-message">{errors.description.message}</p>}
                    </div>



                    <button type="submit" className="submit-btn" disabled={!isDirty} style={{cursor:!isDirty ? 'not-allowed' : 'pointer' }}>
                        {
                            isLoading ? 'Editing...' : 'Edit Task'
                        }
                    </button>
                </form>
            </div>
        </div>
    )
}

export default EditTask
