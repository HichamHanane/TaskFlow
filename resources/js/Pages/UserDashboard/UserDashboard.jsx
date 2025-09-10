import React from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';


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
                <div className="bg-violet-100 border-l-4 border-violet-500 text-violet-700 p-4 rounded-lg shadow">
                    <div className="font-bold text-lg">Tasks You Created</div>
                    <p className="text-3xl font-semibold">{stats.created}</p>
                </div>
                <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-700 p-4 rounded-lg shadow">
                    <div className="font-bold text-lg">Tasks Assigned to You</div>
                    <p className="text-3xl font-semibold">{stats.assigned}</p>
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
