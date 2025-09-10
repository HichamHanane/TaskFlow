import React, { useEffect, useState } from 'react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import './AllUsers.css'
import { CiCirclePlus } from "react-icons/ci";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import AddUserForm from './addUser/AddUserForm';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    outline: 'none',

    // bgcolor: 'background.paper',
    // border: '2px solid #000',
    // boxShadow: 24,
    // p: 4,
};

const AllUsers = ({ auth, users }) => {
    let [openAddUserPopup, setAddUserPopup] = useState(false);

    const displayusers = users?.map((user, index) => {
        return (
            <tr className="user-row" key={index}>
                <td></td>
                <td>
                    <div className="user-info">
                        <div className="avatar am">{((user?.name)?.split('')[0])?.toUpperCase()}</div>
                        <span className="user-name">{user?.name}</span>
                    </div>
                </td>
                <td className="email-column">
                    <div className="user-email">{user?.email}</div>
                </td>
                {/* <td className="role-column">
                    <div className="role">admin</div>
                </td> */}

                <td>
                    <div className="action-btn" title='delete user'>
                        <Link href={`/users/${user?.id}`} method='delete' as='button'>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                            </svg>
                        </Link>
                    </div>
                </td>
            </tr>
        )
    })

    const handleOpenPopup = (openAddUserPopup) => {
        setAddUserPopup(!openAddUserPopup)
    }

    const handleClosePopup = () => {
        setAddUserPopup(!openAddUserPopup)

    }

    useEffect(() => {
        console.log("Auth :", auth);
        console.log('users : ', users);
    }, [])
    return (
        <AuthenticatedLayout
            user={auth.user}
            roles={auth.roles}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Users</h2>}
        >
            <Head title="Users" />
            <div className='btn_div'>
                <button className='btn_add_users' onClick={() => handleOpenPopup(openAddUserPopup)}>
                    <CiCirclePlus size="20px"/><p className='add_link'>new user</p>
                </button>
            </div >
            {/* USERS TABLE */}
            <div className="users-table-container">
                <table className="users-table">
                    <thead className="table-header">
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th className="email-column">Email address</th>
                            <th className="role-column">Actions</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody className='table_body'>
                        {displayusers}
                    </tbody>
                </table>
            </div>

            {/* ADD USER POPUP */}
            <Modal
                open={openAddUserPopup}
                onClose={handleClosePopup}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >

                <Box sx={style}>
                    <AddUserForm handleClosePopup={handleClosePopup} value={openAddUserPopup} />
                </Box>
            </Modal>

        </AuthenticatedLayout>
    )
}

export default AllUsers
