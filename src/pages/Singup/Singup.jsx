
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Signup = () => {

    const { signup } = useAuth()
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [role, setRole] = useState('customer')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSignup = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')

        if (password !== confirmPassword) {
            setError('Passwords do not match!')
            return
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters.')
            return
        }

        setLoading(true)

        const { data, error } = await signup(
            name,
            email,
            password,
            role
        )

        setLoading(false)

        if (error) {
            setError(error.message)
            return
        }

        if (role === 'dentist') {
            setMessage('Registration submitted! Your account is pending admin approval.')
        } else if (data.session) {
            navigate('/customer/dashboard')
        } else {
            setMessage('Account created! Please verify your email before logging in.')
        }
    }

    return (
        <section className="min-h-screen bg-[#e4e1d0] flex items-center justify-center px-5 py-28">

            <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl">

                <h1 className="text-3xl font-bold text-[#203850] text-center">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mt-2">
                    Join  Dental Care
                </p>

                <form onSubmit={handleSignup} className="mt-8">

                    <label className="block font-semibold text-[#203850] mb-2">
                        Full Name
                    </label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-[#203850]"
                    />

                    <label className="block font-semibold text-[#203850] mb-2">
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

                    <label className="block font-semibold text-[#203850] mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Create password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-[#203850]"
                    />

                    <label className="block font-semibold text-[#203850] mb-2">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-[#203850]"
                    />

                    <label className="block font-semibold text-[#203850] mb-2">
                        Account Type
                    </label>

                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#203850]"
                    >
                        <option value="customer">Patient / Customer</option>
                        <option value="dentist">Dentist / Service Provider</option>
                    </select>

                    {error && (
                        <p className="text-red-600 text-sm mt-3">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p className="text-green-700 text-sm mt-3">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#203850] text-white py-3 rounded-lg mt-6 font-semibold hover:bg-[#314c68] transition disabled:opacity-50"
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?{' '}
                    <Link to="/login" className="text-[#203850] font-bold">
                        Login
                    </Link>
                </p>

            </div>

        </section>
    )
}

export default Signup
