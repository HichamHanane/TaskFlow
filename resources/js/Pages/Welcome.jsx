import NavBar from '@/Components/NavBar/NavBar';
import { Head } from '@inertiajs/react';
import './Welcome.css';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Welcome to TaskFlow" />

            <NavBar auth={auth} />

            <div className="welcome-container">
                <div className="content-section">
                    <h1 className="main-title">Organize your life, one task at a time.</h1>
                    <p className="subtitle">
                        TaskFlow is the ultimate solution for managing your projects and achieving your goals, without stress.
                    </p>
                    <a href={route('register')} className="cta-button">
                        Get Started
                    </a>
                </div>

                <div className="version-info">
                    Laravel v{laravelVersion} (PHP v{phpVersion})
                </div>
            </div>
        </>
    );
}