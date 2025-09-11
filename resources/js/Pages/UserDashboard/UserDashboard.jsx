import React from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { FaRegEdit, FaUserPlus } from 'react-icons/fa';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

function UserDashboard({ auth, stats }) {

    const taskStatusData = {
        labels: ['To Do', 'Doing', 'Done'],
        datasets: [
            {
                label: 'Tasks by Status',
                data: [stats.todo, stats.doing, stats.done],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const taskCreationData = {
        labels: ['Your Tasks'],
        datasets: [
            {
                label: 'Created by you',
                data: [stats.created],
                backgroundColor: 'rgba(153, 102, 255, 0.2)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1,
            },
            {
                label: 'Assigned to you',
                data: [stats.assigned],
                backgroundColor: 'rgba(255, 159, 64, 0.2)',
                borderColor: 'rgba(255, 159, 64, 1)',
                borderWidth: 1,
            },
        ],
    };
    return (
        <div>
            {/* <h3 className="text-lg font-medium text-gray-900 mb-4">Welcome, {auth.user.name}! Here are your task statistics.</h3> */}


            {/* Task Count Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Tasks You Created Card */}
                <div className="bg-white p-6 rounded-2xl border-l-4 border-violet-500 shadow-lg transform transition-transform duration-300 hover:scale-105">
                    <div className="flex flex-col items-start">
                        <div className="text-violet-500 mb-3">
                            <FaRegEdit size={40} />
                        </div>
                        <div className="text-4xl font-extrabold text-violet-800">{stats.created}</div>
                        <div className="text-gray-600 text-base font-medium mt-1">Tasks You Created</div>
                    </div>
                </div>

                {/* Tasks Assigned to You Card */}
                <div className="bg-white p-6 rounded-2xl border-l-4 border-amber-500 shadow-lg transform transition-transform duration-300 hover:scale-105">
                    <div className="flex flex-col items-start">
                        <div className="text-amber-500 mb-3">
                            <FaUserPlus size={40} />
                        </div>
                        <div className="text-4xl font-extrabold text-amber-800">{stats.assigned}</div>
                        <div className="text-gray-600 text-base font-medium mt-1">Tasks Assigned to You</div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2 text-center">Tasks by Status</h4>
                    <Doughnut data={taskStatusData} />
                </div>
                <div className="bg-gray-50 p-4 rounded-lg lg:col-span-2">
                    <h4 className="font-bold mb-2 text-center">Created vs. Assigned</h4>
                    <Bar data={taskCreationData} options={
                        {
                            responsive: true,
                            plugins: {
                                legend: { position: 'top' },
                                title: { display: false }
                            }
                        }
                    }
                    />

                </div>
            </div>
        </div>
    )
}

export default UserDashboard
