import React, { useState } from 'react'
import './AllTasks.css'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { BiSolidShow } from "react-icons/bi";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Details from '../DetailsTask/Details';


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

function AllTasks({ auth, tasks }) {

    let [openDetailsPopup, setOpenDetailsPopup] = useState(false)
    let [targetTask,setTargetTask]=useState({})
    const [filter, setFilter] = useState('all');

    const handleCloseDetailsPopup = () => setOpenDetailsPopup(!openDetailsPopup)
    const filteredTasks = tasks.filter(task => {
        if (filter === 'all') return true;
        return task.status === filter;
    });
    const displayTasks = filteredTasks?.map((task, index) => {
        return (
            <tr className="user-row" key={index}>
                <td></td>
                <td>
                    <div className="user-info">
                        {/* <div className="avatar am">A</div> */}
                        <span className="user-name">{task?.title}</span>
                    </div>
                </td>
                <td className="email-column">
                    <div className="user-email">{task?.description}</div>
                </td>
                <td className="email-column flex items-center gap-5">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task?.status === 'done' ? 'bg-green-100 text-green-800' :
                        task.status === 'doing' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                        }`}>
                        {task?.status}
                    </span>
                </td>
                <td className="email-column">
                    <div className="user-email">{task?.creator_name}</div>
                </td>
                <td className="email-column flex justify-between items-center">
                    <div className="user-email flex items-center gap-3">
                        {task?.assignee_name}
                    </div>
                </td>
                <td className="role-column">
                    <div className="role">{task?.created_at.split('T')[0]}</div>
                </td>

                <td>
                    <BiSolidShow title='show Task' onClick={() => {
                        handleCloseDetailsPopup();
                        setTargetTask(task)
                    }} className='cursor-pointer text-blue-600 transition-colors hover:text-blue-500'/>
                </td>
            </tr>
        )
    })
    return (
        <AuthenticatedLayout
            user={auth.user}
            roles={auth.roles}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">All Tasks</h2>}
        >
            <Head title="Users" />
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex space-x-2 ">
                    <button onClick={() => setFilter('all')} className={`px-4 py-2 text-sm font-medium rounded-md ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                        All
                    </button>
                    <button onClick={() => setFilter('to do')} className={`px-4 py-2 text-sm font-medium rounded-md ${filter === 'to do' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                        To Do
                    </button>
                    <button onClick={() => setFilter('doing')} className={`px-4 py-2 text-sm font-medium rounded-md ${filter === 'doing' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                        Doing
                    </button>
                    <button onClick={() => setFilter('done')} className={`px-4 py-2 text-sm font-medium rounded-md ${filter === 'done' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                        Done
                    </button>
                </div>
            </div>
            <div className="users-table-container">
                <table class="users-table">
                    <thead class="table-header">
                        <tr>
                            <th></th>
                            <th>Task Title</th>
                            <th class="email-column">Task Description</th>
                            <th class="email-column">Status</th>
                            <th class="email-column">Created By</th>
                            <th class="email-column">Assignee</th>
                            <th class="role-column">Date Created</th>

                            {/* <th class="role-column">Actions</th> */}
                            <th></th>
                        </tr>
                    </thead>

                    {
                        filteredTasks.length === 0 ? <tr><td colSpan="8" className='text-center p-4 text-blue-800'>No Tasks Found</td></tr>
                            :
                            <tbody className='table_body'>
                                {displayTasks}
                            </tbody>
                    }
                </table>
            </div>
                
            {/* POPUP DETAILS */}
            
            <Modal
                open={openDetailsPopup}
                onClose={handleCloseDetailsPopup}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >

                <Box sx={style}>
                    <Details handleClosePopup={handleCloseDetailsPopup} task={targetTask} />
                    {/* <AddUserForm handleClosePopup={handleClosePopup} value={openAddUserPopup} /> */}
                </Box>
            </Modal>

        </AuthenticatedLayout>
    )
}

export default AllTasks
