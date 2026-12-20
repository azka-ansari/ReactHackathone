
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Login = () => {

    const { login } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleLogin = (e) => {
        e.preventDefault()
        setError('')

        const { data, error } = login(email, password)

        if (error) {
            setError(error.message)
            return
        }

        if (data.user.role === 'customer') {
            navigate('/customer/dashboard')
        } else if (data.user.role === 'dentist') {
            navigate('/dentist/dashboard')
        } else if (data.user.role === 'admin') {
            navigate('/admin/dashboard')
        } else {
            setError('Invalid user role')
        }
    }

    return (
        <section className="min-h-screen bg-[#e4e1d0] flex items-center justify-center px-5 py-28">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

                <h1 className="text-3xl font-bold text-[#203850] text-center">
                    Welcome Back!
                </h1>

                <p className="text-gray-500 text-center mt-2">
                    Login to your Dental account
                </p>

                <form onSubmit={handleLogin} className="mt-8">

                    <label className="block text-[#203850] font-semibold mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-[#203850]"
                    />

                    <label className="block text-[#203850] font-semibold mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#203850]"
                    />

                    {error && (
                        <p className="text-red-600 text-sm mt-3">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-[#203850] text-white py-3 rounded-lg mt-6 font-semibold hover:bg-[#314c68] transition"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-[#203850] font-bold">
                        Sign Up
                    </Link>
                </p>

            </div>

        </section>
    )
}

export default Login
