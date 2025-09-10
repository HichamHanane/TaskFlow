import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import './AddUser.css';
import { IoIosClose } from "react-icons/io";
import { useForm as useInertiaForm, Link, router } from '@inertiajs/react';
import axios from 'axios';


const schema = yup.object().shape({
    name: yup.string().required("Name is required"),
    email: yup.string().email("Invalid email format").required("Email is required"),
    password: yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters long"),
    confirmPassword: yup.string()
        .oneOf([yup.ref('password'), null], "Passwords do not match")
        .required("Password confirmation is required"),
});

const AddUserForm = ({ handleClosePopup }) => {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
    });

    let [isLoading, setIsloading] = useState(false)
    const onSubmit = async (data) => {
        console.log("Data :", data);
        try {
            setIsloading(true)
            let response = await axios.post('/add-user', data);
            console.log("Response :", response);


            if (response.status == 200 && response.statusText == "OK") {
                setIsloading(false)
                handleClosePopup()
                router.visit('/users')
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
                    <h2>Create a New User</h2>
                    <IoIosClose onClick={handleClosePopup} className='close-btn-form' />
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>

                    <div className="input-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            {...register("name")}
                        />
                        {errors.name && <p className="error-message">{errors.name.message}</p>}
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            {...register("email")}
                        />
                        {errors.email && <p className="error-message">{errors.email.message}</p>}
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            {...register("password")}
                        />
                        {errors.password && <p className="error-message">{errors.password.message}</p>}
                    </div>

                    <div className="input-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            {...register("confirmPassword")}
                        />
                        {errors.confirmPassword && <p className="error-message">{errors.confirmPassword.message}</p>}
                    </div>

                    <button type="submit" className="submit-btn" >
                        Create User
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddUserForm;