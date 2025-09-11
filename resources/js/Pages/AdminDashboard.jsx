import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { FaUsers, FaTasks } from 'react-icons/fa';

ChartJS.register(ArcElement, Tooltip, Legend);

function AdminDashboard({ stats, latestTasks }) {
    const taskStatusData = {
        labels: ['To Do', 'Doing', 'Done'],
        datasets: [
            {
                label: 'Tasks by Status',
                data: [stats.todo, stats.doing, stats.done],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.6)', // Blue for To Do
                    'rgba(255, 206, 86, 0.6)', // Yellow for Doing
                    'rgba(75, 192, 192, 0.6)',  // Green for Done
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

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Admin Dashboard</h3>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-6">
                {/* Users Card */}
                <div className="bg-white p-6 rounded-2xl border-l-4 border-blue-500 shadow-lg transition-transform duration-300 hover:scale-105">
                    <div className="flex flex-col items-start">
                        <div className="text-blue-500 mb-3">
                            <FaUsers size={40} />
                        </div>
                        <div className="text-4xl font-extrabold text-blue-800">{stats.users}</div>
                        <div className="text-gray-600 text-base font-medium mt-1">Total Users</div>
                    </div>
                </div>

                {/* Tasks Card */}
                <div className="bg-white p-6 rounded-2xl border-l-4 border-green-500 shadow-lg transition-transform duration-300 hover:scale-105">
                    <div className="flex flex-col items-start">
                        <div className="text-green-500 mb-3">
                            <FaTasks size={40} />
                        </div>
                        <div className="text-4xl font-extrabold text-green-800">{stats.tasks}</div>
                        <div className="text-gray-600 text-base font-medium mt-1">Total Tasks</div>
                    </div>
                </div>
            </div>

            {/* Charts and Latest Tasks */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Task Status Chart */}
                <div className="lg:col-span-1 bg-white p-4 rounded-lg shadow">
                    <h4 className="font-bold mb-4 text-center">Tasks by Status</h4>
                    <div style={{ height: '250px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Doughnut data={taskStatusData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>

                {/* Latest Tasks */}
                <div className="lg:col-span-2 bg-white p-4 rounded-lg shadow">
                    <h4 className="font-bold mb-4">Latest Tasks</h4>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignee</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {latestTasks.length > 0 ? latestTasks.map((task) => (
                                    <tr key={task.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{task.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task?.status === 'done' ? 'bg-green-100 text-green-800' :
                                                    task?.status === 'doing' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-blue-100 text-blue-800'
                                                }`}>
                                                {task?.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.assignee_name || 'Unassigned'}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="3" className="px-6 py-4 text-center text-sm text-gray-500">No tasks found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
