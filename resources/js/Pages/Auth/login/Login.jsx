import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import './Login.css';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Log in" />
            <div className="login-container">
                <div className="login-card">
                    <h1 className="login-title">Welcome to TaskFlow</h1>
                    <p className="login-subtitle">Sign in to your account</p>

                    {status && <div className="login-status-message">{status}</div>}

                    <form onSubmit={submit}>
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                autoComplete="username"
                                autoFocus
                                required
                            />
                            {errors.email && <div className="login-error-message">{errors.email}</div>}
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                            {errors.password && <div className="login-error-message">{errors.password}</div>}
                        </div>

                        <div className="login-options">
                            {/* <label className="remember-me">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                />
                                <span className="text-sm">Remember me</span>
                            </label> */}

                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="forgot-password"
                                >
                                    Forgot your password?
                                </Link>
                            )}
                        </div>

                        <button className="login-button" disabled={processing}>
                            Log in
                        </button>
                    </form>

                    <div className="register-link-container">
                        Don't have an account?
                        <Link href={route('register')} className="register-link">
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
            
        </>
    );
}