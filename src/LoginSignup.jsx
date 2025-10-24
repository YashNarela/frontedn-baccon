

import React, { useState, useEffect } from 'react'
import api from './services/api'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const LoginSignup = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true)
    const [showPassword, setShowPassword] = useState(false)
    const [companies, setCompanies] = useState([])
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        password: '',
        username: '',
        name: '',
        dateOfBirth: '',
        companyId: '',
        emergencyContact: { name: '', phone: '', relationship: '' },
        address: { street: '', city: '', state: '', zipCode: '' },
        medicalRecordNumber: '',
        healthConditions: '',
        medications: '',
        allergies: '',
        insurance: { provider: '', policyNumber: '' }
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [loginIdentifier, setLoginIdentifier] = useState('')

    useEffect(() => {
        if (!isLogin) {
            fetchCompanies()
        }
    }, [isLogin])

    const fetchCompanies = async () => {
        try {
            const res = await api.get('/api/patients/company-list')
            const data = res.data

            console.log('response', data.data);
            
            if (data.success) {
                setCompanies(data.data)
            } else {
                setCompanies([])
            }
        } catch (err) {
            console.error('Error fetching companies:', err)
            toast.error('Error loading organizations')
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        if (name.includes('.')) {
            const [parent, child] = name.split('.')
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }))
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }))
        }
    }

    const handleLoginIdentifierChange = (e) => {
        setLoginIdentifier(e.target.value)
    }



    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            if (isLogin) {
                const payload = {
                    password: formData.password
                }

                if (loginIdentifier.includes('@')) {
                    payload.email = loginIdentifier
                } else {
                    payload.phone = loginIdentifier
                }

                const response = await api.post('/api/auth/login', payload)
                const data = response.data

                if (data.success) {
                    toast.success('Login successful!')

                    // Extract role from token and add to user object
                    const token = data.data.token;
                    let userWithRole = { ...data.data.user };

                    try {
                        // Simple JWT decode without library (for basic use)
                        const payload = JSON.parse(atob(token.split('.')[1]));
                        userWithRole.role = payload.role;
                        console.log('Added role to user:', userWithRole.role);
                    } catch (error) {
                        console.error('Error decoding token:', error);
                        // Fallback: try to get role from activeCompany
                        if (data.data.activeCompany) {
                            userWithRole.role = data.data.activeCompany.role;
                        }
                    }

                    onLogin(userWithRole, token)
                } else {
                    setError(data.message || 'Invalid credentials')
                    toast.error(data.message || 'Invalid credentials')
                }
            } else {
                
                const response = await api.post('/api/auth/register/patient', formData)
                const data = response.data

                if (data.success) {
                    toast.success('Registration successful! Please login.')

                  
                    setIsLogin(true)
                    setFormData({
                        email: '',
                        phone: '',
                        password: '',
                        username: '',
                        name: '',
                        dateOfBirth: '',
                        companyId: '',
                        emergencyContact: { name: '', phone: '', relationship: '' },
                        address: { street: '', city: '', state: '', zipCode: '' },
                        medicalRecordNumber: '',
                        healthConditions: '',
                        medications: '',
                        allergies: '',
                        insurance: { provider: '', policyNumber: '' }
                    })
                    setLoginIdentifier('') // Clear login identifier too
                } else {
                    setError(data.message || 'Something went wrong')
                    toast.error(data.message || 'Registration failed')
                }
            }
        } catch (err) {
            console.error('Auth error:', err);
            const errorMessage = err.response?.data?.message || 'Network error. Please try again.'
            setError(errorMessage)
            toast.error(errorMessage)
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        {isLogin ? 'Sign in to your account' : 'Create patient account'}
                    </h2>
                </div>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        {error}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        {isLogin ? (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Email or Phone
                                    </label>
                                    <input
                                        name="loginIdentifier"
                                        type="text"
                                        required
                                        placeholder="Enter your email or phone number"
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                        value={loginIdentifier}
                                        onChange={handleLoginIdentifierChange}
                                    />
                                </div>
                                <div className="relative">
                                    <label className="block text-sm font-medium text-gray-700">Password</label>
                                    <input
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm pr-10"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? '👁️' : '👁️‍🗨️'}
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Username</label>
                                    <input
                                        name="username"
                                        type="text"
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                        value={formData.username}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        name="name"
                                        type="text"
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* ADDED DATE OF BIRTH FIELD */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                                    <input
                                        name="dateOfBirth"
                                        type="date"
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Select organization</label>
                                    <select
                                        name="companyId"
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                        value={formData.companyId}
                                        onChange={handleChange}
                                    >
                                        <option value="">-- Select organization --</option>
                                        {companies.map(company => (
                                            <option key={company._id} value={company._id}>
                                                {company.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Email</label>
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                                    <input
                                        name="phone"
                                        type="tel"
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="relative">
                                    <label className="block text-sm font-medium text-gray-700">Password</label>
                                    <input
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm pr-10"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? '👁️' : '👁️‍🗨️'}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-2 px-4 text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? 'Loading...' : (isLogin ? 'Sign in' : 'Register')}
                        </button>
                    </div>

                    <div className="text-center">
                        <button
                            type="button"
                            onClick={() => {
                                setIsLogin(!isLogin)
                                setError('')
                                setLoginIdentifier('')
                                setShowPassword(false)
                            }}
                            className="text-blue-600 hover:text-blue-500"
                        >
                            {isLogin ? "Need an account? Sign up" : "Already have an account? Sign in"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginSignup
