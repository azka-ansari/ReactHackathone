
import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem('user')) || null
    )

    const signup = (name, email, password, role) => {

        const users = JSON.parse(localStorage.getItem('users')) || []

        const existingUser = users.find(
            (item) => item.email === email
        )

        if (existingUser) {
            return { error: { message: 'Email already registered!' } }
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            role,
            status: role === 'dentist' ? 'pending' : 'approved'
        }

        users.push(newUser)

        localStorage.setItem('users', JSON.stringify(users))

        return {
            data: { user: newUser },
            error: null
        }
    }

    const login = (email, password) => {

        const users = JSON.parse(localStorage.getItem('users')) || []

        const existingUser = users.find(
            (item) => item.email === email && item.password === password
        )

        if (!existingUser) {
            return { error: { message: 'Invalid email or password' } }
        }

        if (existingUser.role === 'dentist' && existingUser.status !== 'approved') {
            return { error: { message: 'Your account is pending admin approval.' } }
        }

        setUser(existingUser)
        localStorage.setItem('user', JSON.stringify(existingUser))

        return {
            data: { user: existingUser },
            error: null
        }
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('user')
    }

    return (
        <AuthContext.Provider value={{ user, signup, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
