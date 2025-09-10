import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import './Dashboard.css'
import UserDashboard from './UserDashboard/UserDashboard';
import AdminDashboard from './AdminDashboard';
import { useEffect } from 'react';




export default function Dashboard({ auth, stats,latestTasks }) {
    // If you pass roles as an array from the backend
    const roles = auth.roles || [];
    const isAdmin = roles.includes('admin');
    const isUser = roles.includes('user');


    useEffect(()=>{
        console.log("auth",auth);
        
    },[])
    return (
        <AuthenticatedLayout
            user={auth.user}
            roles={auth.roles}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            {isAdmin && (
                                <AdminDashboard stats={stats} latestTasks={latestTasks} auth={auth}/>
                            )}
                            {isUser && !isAdmin && (
                                <UserDashboard stats={stats} auth={auth} />
                            )}
                            {!isAdmin && !isUser && (
                                <div>
                                    You're logged in!
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}