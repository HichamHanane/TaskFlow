import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import React, { useEffect, useState } from 'react'
import './Tasks.css'
import { CiCirclePlus } from "react-icons/ci";
import { BiSolidShow } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import AddTask from '../AddTask/AddTask';
import axios from 'axios';
import { toast } from 'sonner';
import Details from '../DetailsTask/Details';
import { RiEditLine } from "react-icons/ri";
import EditTask from '../EditTask/EditTask';
import { GoPlus } from "react-icons/go";

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    outline: 'none',
};

// Nouveau composant pour afficher une tâche en tant que carte
const TaskCard = ({ task, auth, users, handleCloseDetailsPopup, handleCloseEditTaskPopup, handleTaskDelete, setShowStatusSelect, setShowAssigneeSelect, setTargetTask, targetTask, showStatusSelect, handleSelectChange, showAssigneeSelect, assigneeChange }) => {
    return (
        <div className="task-card">
            <div className="card-header">
                <span className="task-title">{task?.title}</span>
                <div className="action-btn">
                    <BiSolidShow title='show Task' onClick={() => {
                        handleCloseDetailsPopup();
                        setTargetTask(task)
                    }} />
                    <FiEdit title='edit task' onClick={() => {
                        handleCloseEditTaskPopup();
                        setTargetTask(task)
                    }} />
                    {
                        task?.creator_id == auth?.user?.id
                            ?
                            <button onClick={() => handleTaskDelete(task?.id)}>
                                <MdDelete title='delete task' />
                            </button>
                            : null
                    }
                </div>
            </div>
            <p className="task-description">{task?.description}</p>
            <div className="card-details">
                <div className="detail-item">
                    <strong>Status:</strong>
                    <div className="status-container">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task?.status === 'done' ? 'bg-green-100 text-green-800' :
                            task.status === 'doing' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                            }`}>
                            {task?.status}
                        </span>
                        {
                            task?.assigned_user_id == auth?.user?.id
                                ?
                                <button
                                    onClick={() => {
                                        setShowStatusSelect(!showStatusSelect);
                                        setTargetTask(task);
                                    }}
                                >
                                    <RiEditLine color='#8b5cf6' title='edit status' />
                                </button>
                                : null
                        }
                        {
                            showStatusSelect && targetTask?.id === task?.id && (
                                <select name="" id="modern-select" onChange={handleSelectChange}>
                                    <option value="">Choose status</option>
                                    <option value="to do">To do</option>
                                    <option value="doing">Doing</option>
                                    <option value="done">Done</option>
                                </select>
                            )
                        }
                    </div>
                </div>
                <div className="detail-item">
                    <strong>Created By:</strong> <span>{task?.creator_name}</span>
                </div>
                <div className="detail-item">
                    <strong>Assignee:</strong>
                    <div className="assignee-container">
                        <span>{task?.assigned_user_id == null ? 'none' : task?.assignee_name}</span>
                        {
                            task?.creator_id == auth?.user?.id
                                ?
                                <button
                                    onClick={() => {
                                        setShowAssigneeSelect(!showAssigneeSelect);
                                        setTargetTask(task)
                                    }}
                                >
                                    <GoPlus title='assigned user' />
                                </button>
                                : null
                        }
                        {
                            showAssigneeSelect && targetTask?.id === task?.id && (
                                <select name="" id="modern-select" onChange={assigneeChange}>
                                    <option value="">Choose assignee</option>
                                    {users?.map((user, index) => <option value={user?.id} key={index}>{user?.name}</option>)}
                                </select>
                            )
                        }
                    </div>
                </div>
                <div className="detail-item">
                    <strong>Date Created:</strong> <span>{task?.created_at.split('T')[0]}</span>
                </div>
            </div>
        </div>
    )
}

function Tasks({ auth, users, tasks }) {
    let [openAddTaskPopup, setOpenAddPopup] = useState(false);
    let [openDetailsPopup, setOpenDetailsPopup] = useState(false);
    let [openEditTaskPopup, setOpenEditTask] = useState(false)
    let [loading, setLoading] = useState(false);
    let [targetTask, setTargetTask] = useState({})
    let [statusSelect, setStatusSelect] = useState()
    let [showStatusSelect, setShowStatusSelect] = useState(false)
    let [showAssigneeSelect, setShowAssigneeSelect] = useState(false)
    let [assignedUser, setAssigneedUser] = useState();

    // Nouvel état pour gérer l'affichage mobile
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    const handleClosePopup = () => setOpenAddPopup(!openAddTaskPopup)
    const handleCloseDetailsPopup = () => setOpenDetailsPopup(!openDetailsPopup)
    const handleCloseEditTaskPopup = () => setOpenEditTask(!openEditTaskPopup)

    const handleAssigneeSelectChange = async () => {
        setShowAssigneeSelect(!showAssigneeSelect)
    }

    const assigneeChange = async (e) => {
        let new_assigneedUser_value = e.target.value
        setAssigneedUser(new_assigneedUser_value)
        try {
            let response = await axios.post(`/edit-assigned_user/${targetTask?.id}`, { assigned_user_id: e.target.value });
            if (response.status === 200 && response.statusText === "OK") {
                setShowAssigneeSelect(false)
                toast.success(response.data.message)
                router.visit('/tasks')
            }
        } catch (error) {
            console.log('Error updatinf status :', error);
            setShowAssigneeSelect(false);
        }
    }

    const handleSelectChange = async (e) => {
        let new_status_value = e.target.value
        setStatusSelect(new_status_value)
        try {
            let response = await axios.put(`/update-status/${targetTask?.id}`, { status: e.target.value });
            if (response.status === 200 && response.statusText === "OK") {
                setShowStatusSelect(false);
                toast.success(response.data.message)
                router.visit('/tasks')
            }
        } catch (error) {
            console.log('Error updatinf status :', error);
            setShowStatusSelect(false);
        }
    }

    const handleTaskDelete = async (id) => {
        try {
            setLoading(true)
            toast.loading("deleting task");
            let response = await axios.delete(`/tasks/${id}`);
            toast.dismiss()
            if (response.status === 200 && response.statusText === "OK") {
                setLoading(false)
                toast.success(response.data.message)
                router.visit('/tasks')
            }
        } catch (error) {
            console.log("Error while deleting task :", error);
            setLoading(false);
            toast.error(error.message);
        }
    }

    const displayTasks = tasks?.map((task, index) => {
        return (
            <tr className="user-row" key={index}>
                <td></td>
                <td>
                    <div className="user-info">
                        <span className="user-name">{task?.title}</span>
                    </div>
                </td>
                <td className="email-column">
                    <div className="user-email">{task?.description}</div>
                </td>
                <td className="email-column flex items-center gap-5">
                    {
                        showStatusSelect && targetTask?.id === task?.id ? (
                            <select name="" id="modern-select" onChange={handleSelectChange}>
                                <option value=""></option>
                                <option value="to do">To do</option>
                                <option value="doing">Doing</option>
                                <option value="done">Done</option>
                            </select>
                        ) : null
                    }
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task?.status === 'done' ? 'bg-green-100 text-green-800' :
                        task.status === 'doing' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                        }`}>
                        {task?.status}
                    </span>
                    {
                        task?.assigned_user_id == auth?.user?.id
                            ?
                            <button
                                onClick={() => {
                                    setShowStatusSelect(!showStatusSelect);
                                    setTargetTask(task);
                                }}
                            >
                                <RiEditLine color='#8b5cf6' title='edit status' />
                            </button>
                            : null
                    }
                </td>
                <td className="email-column">
                    <div className="user-email">{task?.creator_name}</div>
                </td>
                <td className="email-column flex justify-between items-center">
                    <div className="user-email flex items-center gap-3">
                        {
                            showAssigneeSelect && targetTask?.id === task?.id ? (
                                <select name="" id="modern-select" onChange={assigneeChange}>
                                    <option value=""></option>
                                    {users?.map((user, index) => <option value={user?.id} key={index}>{user?.name}</option>)}
                                </select>
                            ) : null
                        }
                        {
                            task?.assigned_user_id == null ? 'none' : task?.assignee_name
                        }
                    </div>
                    {
                        task?.creator_id == auth?.user?.id
                            ?
                            <button
                                onClick={() => {
                                    setShowAssigneeSelect(!showAssigneeSelect);
                                    setTargetTask(task)
                                }}
                            >
                                <GoPlus title='assigned user' />
                            </button>
                            : null
                    }
                </td>
                <td className="role-column">
                    <div className="role">{task?.created_at.split('T')[0]}</div>
                </td>
                <td>
                    <div className="action-btn">
                        <BiSolidShow title='show Task' onClick={() => {
                            handleCloseDetailsPopup();
                            setTargetTask(task)
                        }} />
                        <FiEdit title='edit task' onClick={() => {
                            handleCloseEditTaskPopup();
                            setTargetTask(task)
                        }} />
                        {
                            task?.creator_id == auth?.user?.id
                                ?
                                <button onClick={() => handleTaskDelete(task?.id)}>
                                    <MdDelete title='delete task' />
                                </button>
                                : null
                        }
                    </div>
                </td>
            </tr>
        )
    })

    const displayMobileTasks = tasks?.map((task, index) => (
        <TaskCard
            key={index}
            task={task}
            auth={auth}
            users={users}
            handleCloseDetailsPopup={handleCloseDetailsPopup}
            handleCloseEditTaskPopup={handleCloseEditTaskPopup}
            handleTaskDelete={handleTaskDelete}
            setShowStatusSelect={setShowStatusSelect}
            setShowAssigneeSelect={setShowAssigneeSelect}
            setTargetTask={setTargetTask}
            targetTask={targetTask}
            showStatusSelect={showStatusSelect}
            handleSelectChange={handleSelectChange}
            showAssigneeSelect={showAssigneeSelect}
            assigneeChange={assigneeChange}
        />
    ))

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <AuthenticatedLayout
            user={auth.user}
            roles={auth.roles}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Tasks</h2>}
        >
            <Head title="Tasks" />
            <div className='add_task_div'>
                <button className='add_task_button' onClick={handleClosePopup}>
                    <CiCirclePlus size="15px" /> add task
                </button>
            </div>

            {/* Rendu conditionnel basé sur la taille de l'écran */}
            {isMobile ? (
                <div className="tasks-cards-container">
                    {tasks.length === 0 ? <p className='no-tasks-found'>No Tasks Found</p> : displayMobileTasks}
                </div>
            ) : (
                <div className="users-table-container">
                    <table className="users-table">
                        <thead className="table-header">
                            <tr>
                                <th></th>
                                <th>Task Title</th>
                                <th className="email-column">Task Description</th>
                                <th className="email-column">Status</th>
                                <th className="email-column">Created By</th>
                                <th className="email-column">Assignee</th>
                                <th className="role-column">Date Created</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody className='table_body'>
                            {tasks.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="text-blue-800 text-center py-4">No Tasks Found</td>
                                </tr>
                            ) : displayTasks}
                        </tbody>
                    </table>
                </div>
            )}

            {/* POPUP ADD NEW TASK */}
            <Modal open={openAddTaskPopup} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
                <Box sx={style}>
                    <AddTask handleClosePopup={handleClosePopup} />
                </Box>
            </Modal>

            {/* DETAILS POPUP */}
            <Modal open={openDetailsPopup} onClose={handleCloseDetailsPopup} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
                <Box sx={style}>
                    <Details handleClosePopup={handleCloseDetailsPopup} task={targetTask} />
                </Box>
            </Modal>

            {/* EDIT TASK POPUP */}
            <Modal open={openEditTaskPopup} onClose={handleCloseEditTaskPopup} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
                <Box sx={style}>
                    <EditTask handleClosePopup={handleCloseEditTaskPopup} task={targetTask} />
                </Box>
            </Modal>

        </AuthenticatedLayout>
    )
}

export default Tasks;