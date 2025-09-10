import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import './AddTask.css';
import { IoIosClose } from "react-icons/io";
import { useForm as useInertiaForm, Link, router } from '@inertiajs/react';
import axios from 'axios';


const schema = yup.object().shape({
    title: yup.string().required("title is required"),
    description: yup.string().required("Decription is required"),
});

const AddTask = ({ handleClosePopup }) => {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
    });
    

    let [isLoading, setIsloading] = useState(false)
    
    const onSubmit = async (data) => {
        console.log("Data :", data);

        try {
            setIsloading(true)
            let response = await axios.post('/add-task', data);
            console.log("Response :", response);


            if (response.status == 200 && response.statusText == "OK") {
                setIsloading(false)
                handleClosePopup()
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
                    <h2>Create a New Task</h2>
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



                    <button type="submit" className="submit-btn" disabled={isLoading}>
                        {
                            isLoading ? 'Creating...' : 'Create Task'
                        }
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddTask;