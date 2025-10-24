

import React, { useState, useEffect } from 'react'
import api from './services/api'
const Patient = ({ user, onLogout }) => {
    const [activeTab, setActiveTab] = useState('profile')
    const [profile, setProfile] = useState(null)
    const [assessments, setAssessments] = useState([])
    const [assignments, setAssignments] = useState([])
    const [assessmentForms, setAssessmentForms] = useState([])
    const [loading, setLoading] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [selectedForm, setSelectedForm] = useState(null)

    useEffect(() => {
        if (activeTab === 'profile') {
            fetchProfile()
        } else if (activeTab === 'assessments') {
            fetchAssessments()
        } else if (activeTab === 'assignments') {
            fetchAssignments()
        } else if (activeTab === 'forms') {
            fetchAssessmentForms()
        }
    }, [activeTab])

    const fetchProfile = async () => {
        setLoading(true)
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch('http://localhost:9000/api/patients/profile', {
            //     method: 'GET',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     }
            // })
            // const data = await response.json()
            const response = await api.get('/api/patients/profile')
            const data = response.data
            if (data.success) {
                setProfile(data.data)
            }
        } catch (error) {
            console.error('Error fetching profile:', error)
        } finally {
            setLoading(false)
        }
    }

    const fetchAssessments = async () => {
        setLoading(true)
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch('http://localhost:9000/api/patients/assessments', {
            //     method: 'GET',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     }
            // })
            // const data = await response.json()

            const response = await api.get('/api/patients/assessments')
            const data = response.data
            if (data.success) {
                setAssessments(data.data)
            }
        } catch (error) {
            console.error('Error fetching assessments:', error)
        } finally {
            setLoading(false)
        }
    }

    const fetchAssignments = async () => {
        setLoading(true)
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch('http://localhost:9000/api/patients/assignments', {
            //     method: 'GET',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     }
            // })
            // const data = await response.json()

            const response = await api.get('/api/patients/assignments')
            const data = response.data
            if (data.success) {
                setAssignments(data.data)
            }
        } catch (error) {
            console.error('Error fetching assignments:', error)
        } finally {
            setLoading(false)
        }
    }

    const fetchAssessmentForms = async () => {
        setLoading(true)
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch('http://localhost:9000/api/patients/assessment-forms', {
            //     method: 'GET',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     }
            // })
            // const data = await response.json()

            const response = await api.get('/api/patients/assessment-forms')
            const data = response.data
            if (data.success) {
                setAssessmentForms(data.data)
            }
        } catch (error) {
            console.error('Error fetching assessment forms:', error)
        } finally {
            setLoading(false)
        }
    }

    const tabs = [
        { id: 'profile', name: 'Profile', icon: '👤' },
        { id: 'assessments', name: 'Assessments', icon: '📋' },
        { id: 'assignments', name: 'Assignments', icon: '📝' },
        { id: 'forms', name: 'My Forms', icon: '📄' }
    ]



    const renderFormData = (formData) => {
        if (!formData || Object.keys(formData).length === 0) {
            return <p className="text-gray-500 text-sm">No form data available</p>
        }

        return (
            <div className="space-y-4">
                {Object.entries(formData).map(([key, value]) => {
                    if (!value || value === '' || (Array.isArray(value) && value.length === 0)) {
                        return null
                    }

                    // Check if the value is a signature (base64 image)
                    const isSignature = typeof value === 'string' &&
                        (value.startsWith('data:image/') ||
                            key.toLowerCase().includes('signature'))

                    return (
                        <div key={key} className="border-b border-gray-100 pb-3">
                            <dt className="text-sm font-medium text-gray-600 capitalize mb-1">
                                {key.replace(/_/g, ' ')}
                            </dt>
                            <dd className="text-sm text-gray-900">
                                {isSignature ? (
                                    <div className="mt-2">
                                        <p className="text-xs text-gray-500 mb-2">Signature:</p>
                                        <img
                                            src={value}
                                            alt="Signature"
                                            className="border border-gray-300 rounded max-w-xs max-h-32 object-contain bg-white"
                                        />
                                    </div>
                                ) : Array.isArray(value) ? (
                                    value.join(', ')
                                ) : (
                                    value.toString()
                                )}
                            </dd>
                        </div>
                    )
                })}
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        {/* Mobile menu button */}
                        <div className="flex items-center">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                            >
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                            <div className="ml-4 lg:ml-0">
                                <h1 className="text-xl lg:text-3xl font-bold text-gray-900">Patient Portal</h1>
                                <p className="text-sm lg:text-base text-gray-600">Welcome, {user?.username}</p>
                            </div>
                        </div>

                        <button
                            onClick={onLogout}
                            className="bg-red-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-md hover:bg-red-700 text-sm lg:text-base"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-white border-b border-gray-200">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id)
                                    setMobileMenuOpen(false)
                                }}
                                className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium ${activeTab === tab.id
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                    }`}
                            >
                                <span className="mr-2">{tab.icon}</span>
                                {tab.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                    {/* Sidebar Navigation - Desktop */}
                    <div className="hidden lg:block w-full lg:w-64 flex-shrink-0">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                            <nav className="space-y-1 p-4">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full text-left flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                            }`}
                                    >
                                        <span className="mr-3 text-lg">{tab.icon}</span>
                                        {tab.name}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                        {/* Mobile Tab Indicators */}
                        <div className="lg:hidden mb-6">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <span className="text-2xl mr-3">
                                            {tabs.find(tab => tab.id === activeTab)?.icon}
                                        </span>
                                        <h2 className="text-lg font-semibold text-gray-900 capitalize">
                                            {activeTab}
                                        </h2>
                                    </div>
                                    <span className="text-sm text-gray-500">
                                        {activeTab === 'profile' && 'Personal Information'}
                                        {activeTab === 'assessments' && `${assessments.length} items`}
                                        {activeTab === 'assignments' && `${assignments.length} items`}
                                        {activeTab === 'forms' && `${assessmentForms.length} forms`}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                            {loading && (
                                <div className="text-center py-12">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                                    <p className="mt-4 text-gray-600">Loading...</p>
                                </div>
                            )}

                            {!loading && activeTab === 'profile' && (
                                <div className="p-4 lg:p-6">
                                    <div className="mb-6">
                                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900">Patient Profile</h3>
                                        <p className="text-gray-600 mt-1">Personal details and medical information</p>
                                    </div>

                                    <div className="grid gap-4 lg:gap-6">
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <h4 className="font-medium text-gray-900 mb-3">Basic Information</h4>
                                            <div className="grid gap-3">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                                    <span className="text-sm text-gray-600">Username</span>
                                                    <span className="font-medium text-gray-900">{profile?.user?.username || user?.username}</span>
                                                </div>
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                                    <span className="text-sm text-gray-600">Email</span>
                                                    <span className="font-medium text-gray-900">{profile?.user?.email || user?.email}</span>
                                                </div>
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                                    <span className="text-sm text-gray-600">Phone</span>
                                                    <span className="font-medium text-gray-900">{profile?.user?.phone || user?.phone}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <h4 className="font-medium text-gray-900 mb-3">Medical Information</h4>
                                            <div className="grid gap-3">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                                    <span className="text-sm text-gray-600">Date of Birth</span>
                                                    <span className="font-medium text-gray-900">
                                                        {profile?.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString() : 'Not provided'}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                                    {/* <span className="text-sm text-gray-600">Health Conditions</span> */}
                                                    {/* <span className="font-medium text-gray-900 text-right">
                                                        {profile?.healthConditions?.filter(cond => cond).join(', ') || 'None reported'}
                                                    </span> */}
                                                </div>
                                            </div>
                                        </div>

                                        {/* <div className="bg-gray-50 rounded-lg p-4">
                                            <h4 className="font-medium text-gray-900 mb-3">Emergency Contact</h4>
                                            {profile?.emergencyContact?.name ? (
                                                <div className="grid gap-2">
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-gray-600">Name</span>
                                                        <span className="font-medium text-gray-900">{profile.emergencyContact.name}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-gray-600">Relationship</span>
                                                        <span className="font-medium text-gray-900">{profile.emergencyContact.relationship}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-gray-600">Phone</span>
                                                        <span className="font-medium text-gray-900">{profile.emergencyContact.phone}</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <p className="text-gray-500 text-sm">Not provided</p>
                                            )}
                                        </div> */}
                                    </div>
                                </div>
                            )}

                            {!loading && activeTab === 'assessments' && (
                                <div className="p-4 lg:p-6">
                                    <div className="mb-6">
                                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900">My Assessments</h3>
                                        <p className="text-gray-600 mt-1">All your scheduled and completed assessments</p>
                                    </div>

                                    {assessments.length === 0 ? (
                                        <div className="text-center py-12">
                                            <div className="text-6xl mb-4">📋</div>
                                            <p className="text-gray-500 text-lg">No assessments found</p>
                                            <p className="text-gray-400 text-sm mt-2">Your assessments will appear here once scheduled</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {assessments.map((assessment) => (
                                                <div key={assessment._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                                                        <div className="flex-1">
                                                            <div className="flex items-start space-x-3">
                                                                <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                                    <span className="text-blue-600">📋</span>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <h4 className="text-lg font-semibold text-gray-900 capitalize mb-1">
                                                                        {assessment.type?.replace(/_/g, ' ')} Assessment
                                                                    </h4>
                                                                    <div className="space-y-1 text-sm text-gray-600">
                                                                        <p><strong>Scheduled:</strong> {new Date(assessment.scheduledDate).toLocaleDateString()}</p>
                                                                        {assessment.completedDate && (
                                                                            <p><strong>Completed:</strong> {new Date(assessment.completedDate).toLocaleDateString()}</p>
                                                                        )}
                                                                        {assessment.staff?.user?.username && (
                                                                            <p><strong>Staff:</strong> {assessment.staff.user.username}</p>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mt-3 lg:mt-0 lg:ml-4">
                                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${assessment.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                                    assessment.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                                                        'bg-blue-100 text-blue-800'
                                                                }`}>
                                                                {assessment.status?.replace('_', ' ')}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {!loading && activeTab === 'assignments' && (
                                <div className="p-4 lg:p-6">
                                    <div className="mb-6">
                                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900">My Assignments</h3>
                                        <p className="text-gray-600 mt-1">Tasks and assignments for your care team</p>
                                    </div>

                                    {assignments.length === 0 ? (
                                        <div className="text-center py-12">
                                            <div className="text-6xl mb-4">📝</div>
                                            <p className="text-gray-500 text-lg">No assignments found</p>
                                            <p className="text-gray-400 text-sm mt-2">Your assignments will appear here once created</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {assignments.map((assignment) => (
                                                <div key={assignment._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                                                        <div className="flex-1">
                                                            <div className="flex items-start space-x-3">
                                                                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                                                    <span className="text-green-600">📝</span>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <h4 className="text-lg font-semibold text-gray-900 capitalize mb-1">
                                                                        {assignment.assessment?.type?.replace(/_/g, ' ')} Assignment
                                                                    </h4>
                                                                    <div className="space-y-1 text-sm text-gray-600">
                                                                        <p><strong>Due:</strong> {new Date(assignment.dueDate).toLocaleDateString()}</p>
                                                                        {assignment.completedAt && (
                                                                            <p><strong>Completed:</strong> {new Date(assignment.completedAt).toLocaleDateString()}</p>
                                                                        )}
                                                                        {assignment.staff?.user?.username && (
                                                                            <p><strong>Assigned by:</strong> {assignment.staff.user.username}</p>
                                                                        )}
                                                                        {assignment.instructions && (
                                                                            <p className="mt-2 text-gray-500">
                                                                                <strong>Instructions:</strong> {assignment.instructions}
                                                                            </p>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mt-3 lg:mt-0 lg:ml-4">
                                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${assignment.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                                    assignment.status === 'overdue' ? 'bg-red-100 text-red-800' :
                                                                        assignment.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                                                            'bg-blue-100 text-blue-800'
                                                                }`}>
                                                                {assignment.status?.replace('_', ' ')}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {!loading && activeTab === 'forms' && (
                                <div className="p-4 lg:p-6">
                                    <div className="mb-6">
                                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900">My Assessment Forms</h3>
                                        <p className="text-gray-600 mt-1">Completed assessment forms and results</p>
                                    </div>

                                    {assessmentForms.length === 0 ? (
                                        <div className="text-center py-12">
                                            <div className="text-6xl mb-4">📄</div>
                                            <p className="text-gray-500 text-lg">No completed forms found</p>
                                            <p className="text-gray-400 text-sm mt-2">
                                                Your completed assessment forms will appear here
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-6">
                                            {assessmentForms.map((form) => (
                                                <div key={form._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                                                        <div className="flex-1">
                                                            <div className="flex items-start space-x-3">
                                                                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                                                    <span className="text-purple-600 text-xl">📄</span>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <h4 className="text-xl font-semibold text-gray-900 capitalize mb-2">
                                                                        {form.type?.replace(/_/g, ' ')} Assessment
                                                                    </h4>
                                                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-gray-600">
                                                                        <div>
                                                                            <strong>Completed:</strong><br />
                                                                            {new Date(form.completedDate).toLocaleDateString()}
                                                                        </div>
                                                                        <div>
                                                                            <strong>Version:</strong><br />
                                                                            {form.version}
                                                                        </div>
                                                                        {form.scores && (
                                                                            <div>
                                                                                <strong>Scores:</strong><br />
                                                                                Screening: {form.scores.screening || 'N/A'} | Total: {form.scores.total || 'N/A'}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mt-4 lg:mt-0 lg:ml-4">
                                                            <button
                                                                onClick={() => setSelectedForm(form)}
                                                                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                                                            >
                                                                View Form
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Form Notes */}
                                                    {form.notes && (
                                                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
                                                            <h5 className="font-medium text-yellow-800 mb-2">Staff Notes:</h5>
                                                            <p className="text-yellow-700 text-sm">{form.notes}</p>
                                                        </div>
                                                    )}

                                                    {/* Quick Preview of Form Data */}
                                                    {/* <div className="mt-4">
                                                        <h5 className="font-medium text-gray-900 mb-3">Form Summary:</h5>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                                            {Object.entries(form.formData || {}).slice(0, 6).map(([key, value]) => {
                                                                if (!value || value === '' || (Array.isArray(value) && value.length === 0)) return null
                                                                return (
                                                                    <div key={key} className="bg-gray-50 rounded p-2">
                                                                        <div className="font-medium text-gray-700 text-xs capitalize">
                                                                            {key.replace(/_/g, ' ')}
                                                                        </div>
                                                                        <div className="text-gray-900 truncate">
                                                                            {Array.isArray(value) ? value.join(', ') : value.toString()}
                                                                        </div>
                                                                    </div>
                                                                )
                                                            })}
                                                        </div>
                                                        {Object.keys(form.formData || {}).length > 6 && (
                                                            <p className="text-gray-500 text-sm mt-3">
                                                                + {Object.keys(form.formData || {}).length - 6} more fields
                                                            </p>
                                                        )}
                                                    </div> */}

                                                    {/* Quick Preview of Form Data */}
                                                    <div className="mt-4">
                                                        <h5 className="font-medium text-gray-900 mb-3">Form Summary:</h5>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                                            {Object.entries(form.formData || {}).slice(0, 6).map(([key, value]) => {
                                                                if (!value || value === '' || (Array.isArray(value) && value.length === 0)) return null

                                                                // Skip signature fields in quick preview
                                                                const isSignature = typeof value === 'string' &&
                                                                    (value.startsWith('data:image/') || key.toLowerCase().includes('signature'))

                                                                if (isSignature) return null

                                                                return (
                                                                    <div key={key} className="bg-gray-50 rounded p-2">
                                                                        <div className="font-medium text-gray-700 text-xs capitalize">
                                                                            {key.replace(/_/g, ' ')}
                                                                        </div>
                                                                        <div className="text-gray-900 truncate">
                                                                            {Array.isArray(value) ? value.join(', ') : value.toString()}
                                                                        </div>
                                                                    </div>
                                                                )
                                                            })}
                                                        </div>
                                                        {Object.keys(form.formData || {}).length > 6 && (
                                                            <p className="text-gray-500 text-sm mt-3">
                                                                + {Object.keys(form.formData || {}).length - 6} more fields
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Detail Modal */}
            {selectedForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
                        <div className="bg-purple-600 text-white p-4 flex justify-between items-center">
                            <h2 className="text-xl font-bold">
                                {selectedForm.type?.replace(/_/g, ' ').toUpperCase()} Assessment Form
                            </h2>
                            <button
                                onClick={() => setSelectedForm(null)}
                                className="text-white hover:text-gray-200 text-2xl"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto max-h-[70vh]">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 p-4 bg-gray-50 rounded-lg">
                                <div>
                                    <strong className="text-gray-700">Completed Date:</strong><br />
                                    {new Date(selectedForm.completedDate).toLocaleDateString()}
                                </div>
                                <div>
                                    <strong className="text-gray-700">Assessment Type:</strong><br />
                                    {selectedForm.type?.replace(/_/g, ' ')}
                                </div>
                                <div>
                                    <strong className="text-gray-700">Version:</strong><br />
                                    {selectedForm.version}
                                </div>
                            </div>

                            {selectedForm.scores && (
                                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                                    <h3 className="font-semibold text-blue-900 mb-2">Assessment Scores</h3>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                                        <div>
                                            <strong>Screening:</strong> {selectedForm.scores.screening || 'N/A'}
                                        </div>
                                        <div>
                                            <strong>Total Score:</strong> {selectedForm.scores.total || 'N/A'}
                                        </div>
                                        <div>
                                            <strong>Category:</strong> {selectedForm.scores.category || 'N/A'}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {selectedForm.notes && (
                                <div className="mb-6 p-4 bg-yellow-50 rounded-lg">
                                    <h3 className="font-semibold text-yellow-900 mb-2">Staff Notes</h3>
                                    <p className="text-yellow-800">{selectedForm.notes}</p>
                                </div>
                            )}

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-4 text-lg">Form Responses</h3>
                                {renderFormData(selectedForm.formData)}
                            </div>
                        </div>

                        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                            <button
                                onClick={() => setSelectedForm(null)}
                                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Patient