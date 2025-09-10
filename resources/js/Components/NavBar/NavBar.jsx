import React, { useEffect } from 'react'
import { Link } from '@inertiajs/react'
import './NavBar.css'

function NavBar({ auth }) {
    useEffect(()=>{},[])
    return (
        <div className='nav-container'>
            <div className='logo-container'>
                <Link href='/' className="logo-link">
                    <h1 className="logo-text">TaskFlow</h1>
                </Link>
            </div>
            
            <div className="auth-links">
                {auth.user ? (
                    <Link
                        href={route('dashboard')}
                        className="btn btn-primary"
                    >
                        Dashboard
                    </Link>
                ) : (
                    <>
                        <Link
                            href={route('login')}
                            className="btn btn-secondary"
                        >
                            Log in
                        </Link>

                        <Link
                            href={route('register')}
                            className="btn btn-primary"
                        >
                            Register
                        </Link>
                    </>
                )}
            </div>
        </div>
    )
}

export default NavBar