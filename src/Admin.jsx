

import React, { useState, useEffect } from 'react'
import axios from 'axios'
import moment from "moment-timezone";
import api from './services/api';
import "./index.css"
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
const Admin = ({ user, onLogout }) => {
    const [activeTab, setActiveTab] = useState('staff')
    const [staffList, setStaffList] = useState([])
    const [assignments, setAssignments] = useState([])
    const [showStaffForm, setShowStaffForm] = useState(false)
    const [showAssignmentForm, setShowAssignmentForm] = useState(false)
    const [loading, setLoading] = useState(false)
    const [editingStaff, setEditingStaff] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);

   
    const [showAssessmentForm, setShowAssessmentForm] = useState(false);
    const [assessmentsList, setAssessmentsList] = useState([]);
    const [assessmentForm, setAssessmentForm] = useState({
        type: '',
        patientId: '',
        staffId: '',
        scheduledDate: '',
        selectedAssessments: []
    });

    const [staffForm, setStaffForm] = useState({
        username: '',
        email: '',
        phone: '',
        password: '',
        firstName: '',
        lastName: '',
        employeeId: '',
        department: '',
        position: '',
        qualifications: '',
        certifications: '',
        hireDate: '',
        supervisor: '',
        medicalInstitution: '',
        address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: '',
        },
    });


    const [assignmentForm, setAssignmentForm] = useState({
        selectedAssessmentIds: [], 
        assessmentId: '',
        staffId: '',
        patientId: '',
        dueDate: '',
        priority: 'medium',
        instructions: ''
    })

   
    const assessmentData = {
        assessments: [
            {
                name: "Admission Assessment",
                type: "admission",
                version: "2.0",
                sections: [
                    {
                        name: "Admission Details",
                        fields: [
                            {
                                id: "living_situation",
                                label: "B. Where is the participant living?",
                                type: "radio",
                                options: [
                                    "2. Home in Community",
                                    "3. Nursing Home",
                                    "4. Emergency Room",
                                    "5. Assisted Living",
                                    "6. Other",
                                ],
                            },
                            {
                                id: "previous_hospitalizations",
                                label: "C. Previous hospitalizations and what was it for?",
                                type: "textarea",
                            },
                        ],
                    },
                    {
                        name: "ADLs",
                        fields: [
                            {
                                id: "dressing",
                                label: "B. Dressing",
                                type: "radio",
                                options: [
                                    "1. Independent",
                                    "2. Supervision",
                                    "3. 1 assist",
                                    "4. 2 assist",
                                    "5. Dependent",
                                ],
                            },
                            // ... include other fields as needed for Phase 1
                        ],
                    },
                ],
            },
            {
                name: "Home Safety Assessment",
                type: "home_safety",
                version: "1.0",
                sections: [
                    {
                        name: "Bathroom",
                        fields: [
                            {
                                id: "bathroom_wheelchair_accessible",
                                label: "a. Is the bathroom accessible for a wheelchair or walker?",
                                type: "radio",
                                options: ["1. Yes", "2. No", "3. N/A = Not Applicable"],
                            },
                            // ... other fields
                        ],
                    },
                ],
            },
        ],
    };

    const [patientList, setPatientList] = useState([]);

    useEffect(() => {
        if (activeTab === 'staff') {
            fetchStaff()
          
        } else if (activeTab === 'assignments') {
            fetchAssignments()
            fetchAssessments(); 
            fetchPatients();
        } else if (activeTab === 'patients') {
            fetchPatients();
        } else if (activeTab === 'assessments') {
            fetchAssessments(); // NEW: Fetch assessments when tab is active
            fetchPatients();
        }
    }, [activeTab])

    const formatToLocal = (utcDate, format = "YYYY-MM-DD hh:mm A") => {
        return moment.utc(utcDate).local().format(format);
    };

    // Form validation functions
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone) => {
        const phoneRegex = /^\d{10}$/;
        return phoneRegex.test(phone.replace(/\D/g, ''));
    };

    const validateStaffForm = (isEdit = false) => {
        if (!staffForm.username.trim()) {
            toast.error('Username is required');
            return false;
        }

        if (!validateEmail(staffForm.email)) {
            toast.error('Please enter a valid email address');
            return false;
        }

        if (!validatePhone(staffForm.phone)) {
            toast.error('Phone number must be exactly 10 digits');
            return false;
        }

        if (!isEdit && staffForm.password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return false;
        }

        if (isEdit && staffForm.password && staffForm.password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return false;
        }

        return true;
    };


    const fetchAssessments = async () => {
        try {
            const response = await api.post('/api/assessments/getallAssements', {});

            if (response.data.success) {
               
                setAssessmentsList(response.data.data.assessments || []);
            } else {
                setAssessmentsList([]);
            }
        } catch (error) {
            console.error('Error fetching assessments:', error);
            setAssessmentsList([]);
        }
    };
   
    const handleAssessmentSelection = (assessmentType, isSelected) => {
        setAssessmentForm(prev => {
            // Ensure selectedAssessments is always an array
            const currentSelected = Array.isArray(prev.selectedAssessments) ? prev.selectedAssessments : [];

            const selectedAssessments = isSelected
                ? [...currentSelected, assessmentType]
                : currentSelected.filter(type => type !== assessmentType);

            return {
                ...prev,
                selectedAssessments
            };
        });
    };
    const handleAssessmentCreate = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
          
            if (!assessmentForm.patientId || !assessmentForm.staffId || !assessmentForm.scheduledDate) {
                toast.error('Please fill all required fields: Patient, Staff, and Scheduled Date');
                setLoading(false);
                return;
            }

            if (assessmentForm.selectedAssessments.length === 0) {
                toast.error('Please select at least one assessment type');
                setLoading(false);
                return;
            }

          
            const assessmentsToCreate = assessmentForm.selectedAssessments.map(assessmentType => {
                const assessmentConfig = assessmentData.assessments.find(a => a.type === assessmentType);
                return {
                    type: assessmentType,
                    version: assessmentConfig?.version || "1.0",
                    patientId: assessmentForm.patientId,
                    staffId: assessmentForm.staffId,
                    scheduledDate: assessmentForm.scheduledDate,
                    notes: `Scheduled ${assessmentConfig?.name || assessmentType} assessment`
                };
            });

            console.log('Creating multiple assessments:', assessmentsToCreate);

            // Send bulk creation request
            const response = await api.post('/api/assessments', {
                assessments: assessmentsToCreate
            });

            if (response.data.success) {
                const createdCount = response.data.data?.assessments?.length || response.data.data?.count || assessmentsToCreate.length;

                setShowAssessmentForm(false);
                setAssessmentForm({
                    patientId: '',
                    staffId: '',
                    scheduledDate: '',
                    selectedAssessments: []
                });

                fetchAssessments();
                toast.success(`Successfully created ${createdCount} assessments!`);
            } else {
                toast.error(response.data.message || 'Error creating assessments');
            }
        } catch (error) {
            console.error('Error creating assessments:', error);
            const errorMessage = error.response?.data?.message || 'Error creating assessments';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };



    const handleDeleteAssessment = async (assessmentId) => {
        if (!window.confirm("Are you sure you want to delete this assessment?")) return;

        try {
            const response = await api.post("/api/assessments/delete", { assessmentId });
            if (response.data.success) {
                fetchAssessments();
                toast.success("Assessment deleted successfully");
            } else {
                toast.error(response.data.message || "Error deleting assessment");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error deleting assessment");
        }
    };



    const handleEditClick = (staff) => {
        setEditingStaff(staff);
        setStaffForm({
            username: staff.user?.username || "",
            email: staff.user?.email || "",
            phone: staff.user?.phone || "",
            password: '',
            firstName: staff.user?.firstName || "",
            lastName: staff.user?.lastName || "",
          
            department: staff.department || "",
            position: staff.position || "",
            qualifications: Array.isArray(staff.qualifications)
                ? staff.qualifications.join(', ')
                : staff.qualifications || "",
            certifications: Array.isArray(staff.certifications)
                ? staff.certifications.join(', ')
                : staff.certifications || "",
            hireDate: staff.hireDate ? staff.hireDate.split('T')[0] : "",
         
            medicalInstitution: staff.medicalInstitution || "",
            address: {
                street: staff.address?.street || "",
                city: staff.address?.city || "",
                state: staff.address?.state || "",
                zipCode: staff.address?.zipCode || "",
                country: staff.address?.country || "",
            },
        });
        setShowEditModal(true);
    };
    const handleDeleteClick = async (staffId) => {
        if (!window.confirm("Are you sure you want to delete this staff?")) return;

        try {
            const response = await api.post("/api/staff/deletestaff", { staffId });
            if (response.data.success) {
                fetchStaff();
                toast.success("Staff deleted successfully");
            } else {
                toast.error(response.data.message || "Error deleting staff");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error deleting staff");
        }
    };

    const fetchStaff = async () => {
        try {
            const response = await api.get('/api/staff/getstafflist')
            setStaffList(response.data.data)
        } catch (error) {
            console.error('Error fetching staff:', error)
            toast.error('Error fetching staff list');
        }
    }

    const fetchPatients = async () => {
        try {
            const res = await api.get('/api/auth/admin/getpatientlist');
            if (res.data.success) {
                setPatientList(res.data.data);
            } else {
                console.error('Failed to fetch patients:', res.data.message);
                toast.error('Failed to fetch patients');
            }
        } catch (err) {
            console.error('Error fetching patients:', err);
            toast.error('Error fetching patients');
        }
    };

  
    const fetchAssignments = async () => {
        try {
            const response = await api.post('/api/assignments/getassignmentsbystaff', {});
            if (response.data && response.data.success) {
                setAssignments(response.data.data.assignments || [])
            } else {
                setAssignments(response.data.data.assignments || [])
            }
        } catch (error) {
            console.error('Error fetching assignments:', error)
            setAssignments([])
            toast.error('Error fetching assignments');
        }
    }

  
    
    const handleStaffSubmit = async (e) => {
        e.preventDefault();
        if (!validateStaffForm(false)) return;

        setLoading(true);
        try {
            const payload = {
                ...staffForm,
                qualifications: staffForm.qualifications
                    ? staffForm.qualifications.split(',').map((q) => q.trim())
                    : [],
                certifications: staffForm.certifications
                    ? staffForm.certifications.split(',').map((c) => c.trim())
                    : [],
            };

            const response = await api.post('/api/auth/admin/createstaff', payload);
            const data = response.data;

            if (data.success) {
                setShowStaffForm(false);
                // reset
                setStaffForm({
                    username: '', email: '', phone: '', password: '', firstName: '', lastName: '',
                    department: '', position: '', qualifications: '', certifications: '',
                    hireDate: '', supervisor: '', medicalInstitution: '',
                    address: { street: '', city: '', state: '', zipCode: '', country: '' }
                });
                fetchStaff();
                toast.success('Staff created successfully!');
            } else {
                toast.error(data.message || 'Error creating staff');
            }
        } catch (error) {
            toast.error('Error creating staff');
        } finally {
            setLoading(false);
        }
    };


    const handleAssignmentSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
           
            if (!assignmentForm.staffId || !assignmentForm.patientId || !assignmentForm.dueDate) {
                toast.error('Please fill all required fields: Staff, Patient, and Due Date');
                setLoading(false);
                return;
            }

            if (!assignmentForm.selectedAssessmentIds || assignmentForm.selectedAssessmentIds.length === 0) {
                toast.error('Please select at least one assessment to assign');
                setLoading(false);
                return;
            }

        
            const assignmentsToCreate = assignmentForm.selectedAssessmentIds.map(assessmentId => {
                return {
                    assessmentId: assessmentId,
                    staffId: assignmentForm.staffId,
                    patientId: assignmentForm.patientId,
                    dueDate: assignmentForm.dueDate,
                    priority: assignmentForm.priority,
                    instructions: assignmentForm.instructions,
                    assignedBy: user?.id || user?._id || 'admin'
                };
            });

            console.log('Creating multiple assignments:', assignmentsToCreate);

        
            const response = await api.post('/api/assignments/assigntostaff', {
                assignments: assignmentsToCreate
            });

            if (response.data && response.data.success) {
                await fetchAssignments();
                setAssignmentForm({
                    selectedAssessmentIds: [],
                    staffId: '',
                    patientId: '',
                    dueDate: '',
                    priority: 'medium',
                    instructions: ''
                });
                setShowAssignmentForm(false);
                toast.success(`Successfully assigned ${response.data.data?.count || assignmentsToCreate.length} assessments!`);
            } else {
                const msg = (response.data && response.data.message) || 'Failed to create assignments';
                toast.error(msg);
            }
        } catch (error) {
            console.error('Error assigning assessments:', error);
            const errMsg = error?.response?.data?.message || error.message || 'Error assigning assessments';
            toast.error(errMsg);
        } finally {
            setLoading(false);
        }
    }
    const handleEditSubmit = async (e) => {
        e.preventDefault();

        if (!validateStaffForm(true)) {
            return;
        }

        setLoading(true);
        try {
            const updateData = {
                staffId: editingStaff._id,
                username: staffForm.username,
                email: staffForm.email,
                phone: staffForm.phone,
                firstName: staffForm.firstName,
                lastName: staffForm.lastName,
            
                department: staffForm.department,
                position: staffForm.position,
                qualifications: staffForm.qualifications
                    ? staffForm.qualifications.split(',').map(q => q.trim()).filter(q => q)
                    : [],
                certifications: staffForm.certifications
                    ? staffForm.certifications.split(',').map(c => c.trim()).filter(c => c)
                    : [],
                hireDate: staffForm.hireDate,
       
                medicalInstitution: staffForm.medicalInstitution,
                address: staffForm.address,
            };

        
            if (staffForm.password.trim()) {
                updateData.password = staffForm.password;
            }

            const response = await api.post("/api/staff/editstaff", updateData);

            if (response.data.success) {
                setShowEditModal(false);
                setStaffForm({
                    username: '', email: '', phone: '', password: '', firstName: '', lastName: '',
                    employeeId: '', department: '', position: '', qualifications: '', certifications: '',
                    hireDate: '', supervisor: '', medicalInstitution: '',
                    address: { street: '', city: '', state: '', zipCode: '', country: '' }
                });
                fetchStaff();
                toast.success("Staff updated successfully");
            } else {
                toast.error(response.data.message || "Error updating staff");
            }
        } catch (error) {
            console.error("Error updating staff:", error);
            toast.error("Error updating staff");
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
                            <p className="text-gray-600">Welcome, {user?.username}</p>
                        </div>
                        <button
                            onClick={onLogout}
                            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Tabs */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8">
                        {['staff', 'assignments', 'assessments', 'patients'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${activeTab === tab
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content */}
                <div className="mt-8">
                    {activeTab === 'staff' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Staff Management</h2>
                                <button
                                    onClick={() => setShowStaffForm(true)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                                >
                                    Add Staff
                                </button>
                            </div>


                      

                            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Username</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">First Name</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Last Name</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Email</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Phone</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Department</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Position</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Qualifications</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Certifications</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Medical Institution</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Hire Date</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {staffList.map((staff) => (
                                                <tr key={staff._id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.user?.username}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.user?.firstName || "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.user?.lastName || "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.user?.email}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.user?.phone ? staff.user.phone : "NA"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.department || "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.position || "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {Array.isArray(staff.qualifications) && staff.qualifications.length > 0
                                                            ? staff.qualifications.join(', ')
                                                            : "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {Array.isArray(staff.certifications) && staff.certifications.length > 0
                                                            ? staff.certifications.join(', ')
                                                            : "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.medicalInstitution || "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {staff.hireDate ? formatToLocal(staff.hireDate, 'YYYY-MM-DD') : "—"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                        <div className="flex space-x-2">
                                                            <button
                                                                onClick={() => handleEditClick(staff)}
                                                                className="text-blue-600 hover:text-blue-800 transition-colors"
                                                            >
                                                                <CiEdit />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteClick(staff._id)}
                                                                className="text-red-600 hover:text-red-800 transition-colors"
                                                            >
                                                                <MdDeleteOutline />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'assessments' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Assessments Management</h2>
                                <button
                                    onClick={() => setShowAssessmentForm(true)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                                >
                                    Create Assessments
                                </button>
                            </div>

                            {/* Assessments List */}
                            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Type</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Patient</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Staff</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Status</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Scheduled Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {assessmentsList.length > 0 ? (
                                                assessmentsList.map((assessment) => (
                                                    <tr key={assessment._id} className="hover:bg-gray-50">
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                                                            {assessment.type}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                            {assessment.patient?.firstName || assessment.patient?.user?.email || 'Patient'}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                            {assessment.staff?.user?.firstName || assessment.staff?.user?.email || 'Staff'}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                            <span className={`px-2 py-1 text-xs rounded-full ${assessment.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                                    assessment.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                                                        assessment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                                            'bg-blue-100 text-blue-800'
                                                                }`}>
                                                                {assessment.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                            {assessment.scheduledDate ? formatToLocal(assessment.scheduledDate, 'YYYY-MM-DD') : '—'}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                                                        No assessments found. Create your first assessment!
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}



                    {activeTab === 'patients' && (
                        <div>
                            <h2 className="text-2xl font-bold mb-6 text-gray-900">Patient List</h2>

                      

                            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Username</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Email</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Phone</th>
                                                {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Company</th> */}
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">DOB</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Created</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {patientList.map((p) => (
                                                <tr key={p._id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{p.user?.username}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{p.user?.email || 'N/A'}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{p.user?.phone || 'N/A'}</td>
                                                    {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{p.companyId?.username || 'N/A'}</td> */}
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {p.dateOfBirth ? moment(p.dateOfBirth).format('YYYY-MM-DD') : '—'}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{moment(p.createdAt).format('YYYY-MM-DD')}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'assignments' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Assignments</h2>
                                <button
                                    onClick={() => setShowAssignmentForm(true)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                                >
                                    Assign Assessment
                                </button>
                            </div>
                            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                                <ul className="divide-y divide-gray-200">
                                    {assignments.length > 0 ? assignments.map((assignment) => (
                                        <li key={assignment._id}>
                                            <div className="px-4 py-4 sm:px-6">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h3 className="text-lg font-medium text-gray-900 capitalize">
                                                            {assignment.assessment?.type
                                                                ? `${assignment.assessment.type} Assessment`
                                                                : 'Assessment'}
                                                        </h3>

                                                        <p className="text-sm text-gray-600">
                                                            Due: {assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : '—'}
                                                        </p>

                                                        <p className="text-sm text-gray-600">
                                                            Patient: {assignment.patient?.firstName || 'Unknown Patient'}
                                                        </p>

                                                        <p className="text-sm text-gray-600">
                                                            Staff: {assignment.staff?.user?.firstName || assignment.staff?.user?.lastName ?
                                                                `${assignment.staff.user.firstName} ${assignment.staff.user.lastName}` :
                                                                'Unknown Staff'}
                                                        </p>

                                                        <p className="text-sm text-gray-600">
                                                            Status: <span className={`px-2 py-1 text-xs rounded-full ${assignment.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                                    assignment.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                                                        assignment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                                            'bg-blue-100 text-blue-800'
                                                                }`}>
                                                                {assignment.status}
                                                            </span>
                                                        </p>

                                                        {assignment.instructions && (
                                                            <p className="text-sm text-gray-600 mt-2">
                                                                Instructions: {assignment.instructions}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="flex flex-col items-end space-y-2">
                                                        <span className={`px-2 py-1 text-xs rounded-full ${assignment.priority === 'high' ? 'bg-red-100 text-red-800' :
                                                                assignment.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                                                    assignment.priority === 'urgent' ? 'bg-purple-100 text-purple-800' :
                                                                        'bg-green-100 text-green-800'
                                                            }`}>
                                                            {assignment.priority}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            Created: {assignment.createdAt ? formatToLocal(assignment.createdAt, 'MMM DD, YYYY') : '—'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    )) : (
                                        <li className="px-6 py-4 text-center text-gray-500">No assignments found</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Staff Creation Modal */}
            {showStaffForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg max-w-md w-full  max-h-[90vh] overflow-y-auto p-6">
                        <h3 className="text-lg font-bold mb-4">Create Staff Member</h3>
                        <form onSubmit={handleStaffSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="First Name"
                                value={staffForm.firstName}
                                onChange={(e) => setStaffForm({ ...staffForm, firstName: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={staffForm.lastName}
                                onChange={(e) => setStaffForm({ ...staffForm, lastName: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Username"
                                value={staffForm.username}
                                onChange={(e) => setStaffForm({ ...staffForm, username: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={staffForm.email}
                                onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Phone"
                                value={staffForm.phone}
                                onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                value={staffForm.password}
                                onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                required
                            />
                            {/* <input
                                type="text"
                                placeholder="Employee ID"
                                value={staffForm.employeeId}
                                onChange={(e) => setStaffForm({ ...staffForm, employeeId: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            /> */}
                            <input
                                type="text"
                                placeholder="Department"
                                value={staffForm.department}
                                onChange={(e) => setStaffForm({ ...staffForm, department: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Position"
                                value={staffForm.position}
                                onChange={(e) => setStaffForm({ ...staffForm, position: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Qualifications (comma separated)"
                                value={staffForm.qualifications}
                                onChange={(e) => setStaffForm({ ...staffForm, qualifications: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Certifications (comma separated)"
                                value={staffForm.certifications}
                                onChange={(e) => setStaffForm({ ...staffForm, certifications: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="date"
                                placeholder="Hire Date"
                                value={staffForm.hireDate}
                                onChange={(e) => setStaffForm({ ...staffForm, hireDate: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            {/* <input
                                type="text"
                                placeholder="Supervisor ID (optional)"
                                value={staffForm.supervisor}
                                onChange={(e) => setStaffForm({ ...staffForm, supervisor: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            /> */}
                            <input
                                type="text"
                                placeholder="Medical Institution"
                                value={staffForm.medicalInstitution}
                                onChange={(e) => setStaffForm({ ...staffForm, medicalInstitution: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />

                            {/* Address fields */}
                            <div className="border-t pt-3">
                                <h4 className="font-semibold mb-2">Address</h4>
                                <input
                                    type="text"
                                    placeholder="Street"
                                    value={staffForm.address.street}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, street: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="City"
                                    value={staffForm.address.city}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, city: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="State"
                                    value={staffForm.address.state}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, state: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="ZIP Code"
                                    value={staffForm.address.zipCode}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, zipCode: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="Country"
                                    value={staffForm.address.country}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, country: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                            </div>

                            <div className="flex space-x-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowStaffForm(false);
                                        setStaffForm({
                                            username: '', email: '', phone: '', password: '',
                                            firstName: '', lastName: '', employeeId: '', department: '',
                                            position: '', qualifications: '', certifications: '', hireDate: '',
                                            supervisor: '', medicalInstitution: '',
                                            address: { street: '', city: '', state: '', zipCode: '', country: '' }
                                        });
                                    }}
                                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 bg-blue-600 text-white py-2 rounded-md disabled:opacity-50"
                                >
                                    {loading ? 'Creating...' : 'Create'}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}

         

        
            {showAssessmentForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
                        <h3 className="text-lg font-bold mb-4">Create Multiple Assessments</h3>
                        <form onSubmit={handleAssessmentCreate} className="space-y-4">
                            {/* Patient Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Patient *</label>
                                <select
                                    value={assessmentForm.patientId}
                                    onChange={(e) => setAssessmentForm({ ...assessmentForm, patientId: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    required
                                >
                                    <option value="">Select Patient</option>
                                    {patientList.map(patient => (
                                        <option key={patient._id} value={patient._id}>
                                            {patient.username} - {patient.user?.email}
                                        </option>
                                    ))}
                                </select>
                            </div>

                         
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Assign Staff *</label>
                                <select
                                    value={assessmentForm.staffId}
                                    onChange={(e) => setAssessmentForm({ ...assessmentForm, staffId: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    required
                                >
                                    <option value="">Select Staff</option>
                                    {staffList.map(staff => (
                                        <option key={staff._id} value={staff._id}>
                                            {staff.username || staff.user?.username} - {staff.department}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Scheduled Date */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Scheduled Date *</label>
                                <input
                                    type="datetime-local"
                                    value={assessmentForm.scheduledDate}
                                    onChange={(e) => setAssessmentForm({ ...assessmentForm, scheduledDate: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    required
                                />
                            </div>

                          
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Select Assessments to Create *
                                </label>
                                <div className="border border-gray-300 rounded-md p-4 bg-gray-50 max-h-60 overflow-y-auto">
                                    {[
                                        { type: "admission", name: "Admission Assessment", version: "2.0", description: "Initial patient admission evaluation" },
                                        { type: "home_safety", name: "Home Safety Assessment", version: "1.0", description: "Home environment safety evaluation" },
                                        { type: "nutrition", name: "Nutrition Assessment", version: "1.0", description: "Comprehensive nutritional evaluation" },
                                        { type: "mini_nutritional", name: "Mini Nutritional Assessment", version: "1.0", description: "Quick nutritional screening" }
                                    ].map(assessment => (
                                        <label key={assessment.type} className="flex items-start space-x-3 p-2 hover:bg-white rounded">
                                            <input
                                                type="checkbox"
                                                checked={assessmentForm.selectedAssessments?.includes(assessment.type) || false}
                                                onChange={(e) => handleAssessmentSelection(assessment.type, e.target.checked)}
                                                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500"
                                            />
                                            <div className="flex-1">
                                                <span className="text-sm font-medium text-gray-900">{assessment.name}</span>
                                                <p className="text-xs text-gray-500">{assessment.description}</p>
                                                <p className="text-xs text-gray-400">Version: {assessment.version}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                                {assessmentForm.selectedAssessments?.length > 0 && (
                                    <p className="text-sm text-green-600 mt-2">
                                        Selected {assessmentForm.selectedAssessments.length} assessment(s)
                                    </p>
                                )}
                            </div>

                            <div className="flex space-x-2 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAssessmentForm(false);
                                        setAssessmentForm({
                                            patientId: '',
                                            staffId: '',
                                            scheduledDate: '',
                                            selectedAssessments: []
                                        });
                                    }}
                                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading || !assessmentForm.selectedAssessments?.length}
                                    className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Creating...' : `Create ${assessmentForm.selectedAssessments?.length || 0} Assessment(s)`}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Staff Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg max-w-md w-full  max-h-[90vh] overflow-y-auto p-6">
                        <h3 className="text-lg font-bold mb-4">Edit Staff Member</h3>
                        <form onSubmit={handleEditSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="First Name"
                                value={staffForm.firstName || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, firstName: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={staffForm.lastName || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, lastName: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Username"
                                value={staffForm.username || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, username: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={staffForm.email || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Phone"
                                value={staffForm.phone || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="password"
                                placeholder="Leave blank to keep existing password"
                                value={staffForm.password || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                         
                            <input
                                type="text"
                                placeholder="Department"
                                value={staffForm.department || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, department: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Position"
                                value={staffForm.position || ""}
                                onChange={(e) => setStaffForm({ ...staffForm, position: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Qualifications (comma separated)"
                                value={staffForm.qualifications || ""}
                                onChange={(e) =>
                                    setStaffForm({ ...staffForm, qualifications: e.target.value })
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="text"
                                placeholder="Certifications (comma separated)"
                                value={staffForm.certifications || ""}
                                onChange={(e) =>
                                    setStaffForm({ ...staffForm, certifications: e.target.value })
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="date"
                                placeholder="Hire Date"
                                value={
                                    staffForm.hireDate
                                        ? staffForm.hireDate.split("T")[0]
                                        : ""
                                }
                                onChange={(e) => setStaffForm({ ...staffForm, hireDate: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />
                  
                            <input
                                type="text"
                                placeholder="Medical Institution"
                                value={staffForm.medicalInstitution || ""}
                                onChange={(e) =>
                                    setStaffForm({ ...staffForm, medicalInstitution: e.target.value })
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            />

                         
                            <div className="border-t pt-3">
                                <h4 className="font-semibold mb-2">Address</h4>
                                <input
                                    type="text"
                                    placeholder="Street"
                                    value={staffForm.address?.street || ""}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, street: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="City"
                                    value={staffForm.address?.city || ""}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, city: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="State"
                                    value={staffForm.address?.state || ""}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, state: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="ZIP Code"
                                    value={staffForm.address?.zipCode || ""}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, zipCode: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                />
                                <input
                                    type="text"
                                    placeholder="Country"
                                    value={staffForm.address?.country || ""}
                                    onChange={(e) =>
                                        setStaffForm({
                                            ...staffForm,
                                            address: { ...staffForm.address, country: e.target.value },
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                            </div>

                            <div className="flex space-x-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditModal(false);
                                        setStaffForm({
                                            username: '',
                                            email: '',
                                            phone: '',
                                            password: '',
                                            firstName: '',
                                            lastName: '',
                                            employeeId: '',
                                            department: '',
                                            position: '',
                                            qualifications: '',
                                            certifications: '',
                                            hireDate: '',
                                            supervisor: '',
                                            medicalInstitution: '',
                                            address: {
                                                street: '',
                                                city: '',
                                                state: '',
                                                zipCode: '',
                                                country: ''
                                            }
                                        });
                                    }}
                                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 text-white py-2 rounded-md"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}

            {/* Assignment Modal */}
            {/* UPDATED: Assignment Modal with Multiple Selection */}
            {showAssignmentForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
                        <h3 className="text-lg font-bold mb-4">Assign Multiple Assessments</h3>
                        <form onSubmit={handleAssignmentSubmit} className="space-y-4">
                            {/* Multiple Assessment Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Select Assessments to Assign *
                                </label>
                                <div className="border border-gray-300 rounded-md p-4 bg-gray-50 max-h-60 overflow-y-auto">
                                    {assessmentsList.map((assessment) => (
                                        <label key={assessment._id} className="flex items-start space-x-3 p-2 hover:bg-white rounded">
                                            <input
                                                type="checkbox"
                                                checked={assignmentForm.selectedAssessmentIds?.includes(assessment._id) || false}
                                                onChange={(e) => {
                                                    const isSelected = e.target.checked;
                                                    setAssignmentForm(prev => ({
                                                        ...prev,
                                                        selectedAssessmentIds: isSelected
                                                            ? [...(prev.selectedAssessmentIds || []), assessment._id]
                                                            : (prev.selectedAssessmentIds || []).filter(id => id !== assessment._id)
                                                    }));
                                                }}
                                                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500"
                                            />
                                            <div className="flex-1">
                                                <span className="text-sm font-medium text-gray-900 capitalize">{assessment.type}</span>
                                                <p className="text-xs text-gray-500">
                                                    Patient: {assessment.patient?.firstName || assessment.patient?.user?.email || 'Unknown'}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    Scheduled: {assessment.scheduledDate ? formatToLocal(assessment.scheduledDate, 'YYYY-MM-DD') : '—'}
                                                </p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                                {assignmentForm.selectedAssessmentIds?.length > 0 && (
                                    <p className="text-sm text-green-600 mt-2">
                                        Selected {assignmentForm.selectedAssessmentIds.length} assessment(s) to assign
                                    </p>
                                )}
                            </div>

                            {/* Staff Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Assign to Staff *</label>
                                <select
                                    value={assignmentForm.staffId}
                                    onChange={(e) => setAssignmentForm({ ...assignmentForm, staffId: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    required
                                >
                                    <option value="">Select Staff</option>
                                    {staffList.map((staff) => (
                                        <option key={staff._id} value={staff._id}>
                                            {staff.user?.username || staff.username} - {staff.department}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Patient Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Patient *</label>
                                <select
                                    value={assignmentForm.patientId}
                                    onChange={(e) => setAssignmentForm({ ...assignmentForm, patientId: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    required
                                >
                                    <option value="">Select Patient</option>
                                    {patientList.map((p) => (
                                        <option key={p._id} value={p._id}>
                                            {p.user?.username || p.username} - {p.user?.email}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Due Date */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                                <input
                                    type="date"
                                    value={assignmentForm.dueDate}
                                    onChange={(e) => setAssignmentForm({ ...assignmentForm, dueDate: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    required
                                />
                            </div>

                            {/* Priority */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                                <select
                                    value={assignmentForm.priority}
                                    onChange={(e) => setAssignmentForm({ ...assignmentForm, priority: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                    <option value="urgent">Urgent</option>
                                </select>
                            </div>

                            {/* Instructions */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Instructions (optional)</label>
                                <textarea
                                    placeholder="Instructions for the assigned assessments"
                                    value={assignmentForm.instructions}
                                    onChange={(e) => setAssignmentForm({ ...assignmentForm, instructions: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    rows="3"
                                />
                            </div>

                            <div className="flex space-x-2 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAssignmentForm(false);
                                        setAssignmentForm({
                                            selectedAssessmentIds: [],
                                            staffId: '',
                                            patientId: '',
                                            dueDate: '',
                                            priority: 'medium',
                                            instructions: ''
                                        });
                                    }}
                                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading || !assignmentForm.selectedAssessmentIds?.length}
                                    className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Assigning...' : `Assign ${assignmentForm.selectedAssessmentIds?.length || 0} Assessment(s)`}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    )
}

export default Admin