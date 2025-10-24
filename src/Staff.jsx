
import React, { useState, useEffect } from 'react'
import AssessmentForm from './AssessmentForm'
import api from './services/api'
const Staff = ({ user, onLogout }) => {
    const [assignments, setAssignments] = useState([])
    const [completedAssignments, setCompletedAssignments] = useState([])
    const [loading, setLoading] = useState(false)
    const [completedLoading, setCompletedLoading] = useState(false)
    const [selectedAssignment, setSelectedAssignment] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [activeTab, setActiveTab] = useState('active') // 'active' or 'completed'

    useEffect(() => {
        if (activeTab === 'active') {
            fetchAssignments()
        } else {
            fetchCompletedAssignments()
        }
    }, [activeTab])

    const fetchAssignments = async () => {
        setLoading(true)
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch('http://localhost:9000/api/staff/assignments', {
            //     method: 'GET',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     }
            // })
            // const data = await response.json()
            const response = await api.get('/api/staff/assignments')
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

    const fetchCompletedAssignments = async () => {
        setCompletedLoading(true)
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch('http://localhost:9000/api/staff/completed-assessments', {
            //     method: 'GET',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     }
            // })
            // const data = await response.json()
            const response = await api.get('/api/staff/completed-assessments')
            const data = response.data
            if (data.success) {
                setCompletedAssignments(data.data)
            }
        } catch (error) {
            console.error('Error fetching completed assignments:', error)
        } finally {
            setCompletedLoading(false)
        }
    }

    const startAssessment = async (assignmentId) => {
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch(`http://localhost:9000/api/staff/assessment/start/${assignmentId}`, {
            //     method: 'POST',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({})
            // })
            // const data = await response.json()

            const response = await api.post(`/api/staff/assessment/start/${assignmentId}`, {})
            const data = response.data
            if (data.success) {
                const assignment = assignments.find(a => a._id === assignmentId)
                setSelectedAssignment(assignment)
                setShowForm(true)
                fetchAssignments()
            }
        } catch (error) {
            console.error('Error starting assessment:', error)
        }
    }

    const continueAssessment = (assignment) => {
        setSelectedAssignment(assignment)
        setShowForm(true)
    }

    const editCompletedAssessment = (assignment) => {
        setSelectedAssignment(assignment)
        setShowForm(true)
    }

    const reopenAssessment = async (assignmentId) => {
        try {
            // const token = localStorage.getItem('token')
            // const response = await fetch(`http://localhost:9000/api/staff/assessment/reopen/${assignmentId}`, {
            //     method: 'POST',
            //     headers: {
            //         'Authorization': `Bearer ${token}`,
            //         'Content-Type': 'application/json'
            //     },

            //     body: JSON.stringify({})    
            // })
            // const data = await response.json()

            const response = await api.post(`/api/staff/assessment/reopen/${assignmentId}`, {})
            const data = response.data

            console.log(" the response", data);
            
            if (data.success) {
                alert('Assessment reopened for editing!')
                fetchCompletedAssignments()
                setActiveTab('active')
            }
        } catch (error) {
            console.error('Error reopening assessment:', error)
            alert('Error reopening assessment')
        }
    }

    const handleFormClose = () => {
        setShowForm(false)
        setSelectedAssignment(null)
        if (activeTab === 'active') {
            fetchAssignments()
        } else {
            fetchCompletedAssignments()
        }
    }

    const handleFormSubmit = () => {
        setShowForm(false)
        setSelectedAssignment(null)
        if (activeTab === 'active') {
            fetchAssignments()
        } else {
            fetchCompletedAssignments()
        }
    }

    const renderActiveAssignments = () => {
        if (loading) return <p>Loading assignments...</p>
        if (assignments.length === 0) return <p className="text-gray-500">No active assignments found.</p>

        return (
            <div className="space-y-4">
                {assignments.map(assignment => (
                    <div key={assignment._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg">
                                    {assignment.assessment?.type?.replace(/_/g, ' ').toUpperCase()} Assessment
                                </h3>
                                <div className="mt-2 space-y-1">
                                    <p className="text-gray-600">
                                        <strong>Patient:</strong> {assignment.patient?.firstName}
                                    </p>
                                    <p className="text-gray-600">
                                        <strong>Due:</strong> {new Date(assignment.dueDate).toLocaleDateString()}
                                    </p>
                                    <p className="text-gray-600">
                                        <strong>Status:</strong> <span className={`font-medium ${assignment.status === 'completed' ? 'text-green-600' :
                                                assignment.status === 'in_progress' ? 'text-blue-600' :
                                                    'text-orange-600'
                                            }`}>
                                            {assignment.status.replace('_', ' ')}
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-2">
                                {assignment.status === 'assigned' && (
                                    <button
                                        onClick={() => startAssessment(assignment._id)}
                                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                                    >
                                        Start Assessment
                                    </button>
                                )}
                                {assignment.status === 'in_progress' && (
                                    <button
                                        onClick={() => continueAssessment(assignment)}
                                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                                    >
                                        Continue
                                    </button>
                                )}
                            </div>
                        </div>
                        {assignment.instructions && (
                            <div className="mt-3 p-3 bg-gray-50 rounded">
                                <p className="text-gray-600">
                                    <strong>Instructions:</strong> {assignment.instructions}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        )
    }

    const renderCompletedAssignments = () => {
        if (completedLoading) return <p>Loading completed assessments...</p>
        if (completedAssignments.length === 0) return <p className="text-gray-500">No completed assessments found.</p>

        return (
            <div className="space-y-4">
                {completedAssignments.map(assignment => (
                    <div key={assignment._id} className="border border-green-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg text-green-800">
                                    {assignment.assessment?.type?.replace(/_/g, ' ').toUpperCase()} Assessment
                                </h3>
                                <div className="mt-2 space-y-1">
                                    <p className="text-gray-600">
                                        <strong>Patient:</strong> {assignment.patient?.firstName}
                                    </p>
                                    <p className="text-gray-600">
                                        <strong>Completed:</strong> {new Date(assignment.completedAt).toLocaleDateString()}
                                    </p>
                                    <p className="text-gray-600">
                                        <strong>Status:</strong> <span className="text-green-600 font-medium">Completed</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-2">
                                <button
                                    onClick={() => editCompletedAssessment(assignment)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                                >
                                    View
                                </button>
                                <button
                                    onClick={() => reopenAssessment(assignment._id)}
                                    className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition-colors"
                                >
                                    Reopen
                                </button>
                            </div>
                        </div>
                        {assignment.instructions && (
                            <div className="mt-3 p-3 bg-gray-50 rounded">
                                <p className="text-gray-600">
                                    <strong>Instructions:</strong> {assignment.instructions}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Staff Dashboard</h1>
                        <p className="text-gray-600">Welcome, {user?.username}</p>
                    </div>
                    <button
                        onClick={onLogout}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-6 px-4">
                <div className="bg-white shadow rounded-lg">
                    {/* Tab Navigation */}
                    <div className="border-b border-gray-200">
                        <nav className="flex -mb-px">
                            <button
                                onClick={() => setActiveTab('active')}
                                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'active'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                Active Assignments
                                {assignments.length > 0 && (
                                    <span className="ml-2 bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                                        {assignments.length}
                                    </span>
                                )}
                            </button>
                            <button
                                onClick={() => setActiveTab('completed')}
                                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === 'completed'
                                        ? 'border-green-500 text-green-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                Completed Assessments
                                {completedAssignments.length > 0 && (
                                    <span className="ml-2 bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">
                                        {completedAssignments.length}
                                    </span>
                                )}
                            </button>
                        </nav>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        <h2 className="text-xl font-semibold mb-4">
                            {activeTab === 'active' ? 'My Assignments' : 'Completed Assessments'}
                        </h2>

                        {activeTab === 'active' ? renderActiveAssignments() : renderCompletedAssignments()}
                    </div>
                </div>
            </main>

            {/* Assessment Form Modal */}
            {showForm && selectedAssignment && (
                <AssessmentForm
                    assignment={selectedAssignment}
                    onSave={handleFormClose}
                    onSubmit={handleFormSubmit}
                    onClose={handleFormClose}
                    isCompleted={activeTab === 'completed'}
                />
            )}
        </div>
    )
}

export default Staff