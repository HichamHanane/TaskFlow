import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import './Register.css'; 

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <>
            <Head title="Register" />
            <div className="register-container">
                <div className="register-card">
                    <h1 className="register-title">Create your TaskFlow account</h1>
                    {/* <p className="register-subtitle">It's quick and easy.</p> */}

                    <form onSubmit={submit}>
                        <div className="input-group">
                            <label htmlFor="name">Name</label>
                            <input
                                id="name"
                                name="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                autoComplete="name"
                                autoFocus
                                required
                            />
                            {errors.name && <div className="register-error-message">{errors.name}</div>}
                        </div>

                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                autoComplete="username"
                                required
                            />
                            {errors.email && <div className="register-error-message">{errors.email}</div>}
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                autoComplete="new-password"
                                required
                            />
                            {errors.password && <div className="register-error-message">{errors.password}</div>}
                        </div>

                        <div className="input-group">
                            <label htmlFor="password_confirmation">Confirm Password</label>
                            <input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                autoComplete="new-password"
                                required
                            />
                            {errors.password_confirmation && <div className="register-error-message">{errors.password_confirmation}</div>}
                        </div>

                        <button className="register-button" disabled={processing}>
                            Register
                        </button>
                    </form>

                    <div className="login-link-container">
                        Already have an account?
                        <Link href={route('login')} className="login-link">
                            Log in
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}