import React, { useState, useEffect, useCallback, memo } from 'react';
import api from './services/api';
import { toast } from 'react-toastify';

const SuperAdmin = ({ user, onLogout }) => {
    const [activeTab, setActiveTab] = useState('create');
    const [loading, setLoading] = useState(false);
    const [companies, setCompanies] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [companyDetails, setCompanyDetails] = useState({
        company: null,
        adminUsers: []
    });
    const [companiesLoading, setCompaniesLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        companyName: '',
        companyCode: '',
        adminEmail: '',
        adminPassword: '',
        adminFirstName: '',
        adminLastName: '',
        adminPhone: '',
        contactEmail: '',
        contactPhone: '',
        address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: 'USA'
        }
    });


    // const handleEditCompany = async (e) => {
    //     e.preventDefault();
    //     setLoading(true);

    //     try {
    //         const response = await api.put(`/api/superadmin/companies/${selectedCompany._id}`, formData);

    //         if (response.data.success) {
    //             toast.success('Company updated successfully!');
    //             setIsEditing(false);
    //             setSelectedCompany(null);
    //             // Reset form
    //             setFormData({
    //                 companyName: '',
    //                 companyCode: '',
    //                 // ... reset all fields
    //             });
    //             fetchCompanies();
    //         } else {
    //             toast.error(response.data.message || 'Failed to update company');
    //         }
    //     } catch (error) {
    //         console.error('Error updating company:', error);
    //         toast.error(error.response?.data?.message || 'Error updating company');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // Add function to populate form for editing

    const handleEditCompany = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.put(`/api/superadmin/companies/${selectedCompany._id}`, formData);

            if (response.data.success) {
                toast.success('Company updated successfully!');
                setIsEditing(false);
                setSelectedCompany(null);
                // Reset form - FIXED VERSION
                setFormData({
                    companyName: '',
                    companyCode: '',
                    adminEmail: '',
                    adminPassword: '',
                    adminFirstName: '',
                    adminLastName: '',
                    adminPhone: '',
                    contactEmail: '',
                    contactPhone: '',
                    address: {
                        street: '',
                        city: '',
                        state: '',
                        zipCode: '',
                        country: 'USA'
                    }
                });
                fetchCompanies();
            } else {
                toast.error(response.data.message || 'Failed to update company');
            }
        } catch (error) {
            console.error('Error updating company:', error);
            toast.error(error.response?.data?.message || 'Error updating company');
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = async (company) => {
        setSelectedCompany(company);
        setIsEditing(true);

        try {
            // Fetch company details to get admin users
            const response = await api.get(`/api/superadmin/companies/${company._id}`);

            if (response.data.success) {
                const companyData = response.data.data;
                const adminUser = companyData.adminUsers?.[0]; // Get first admin user

                setFormData({
                    companyName: company.name,
                    companyCode: company.code,
                    adminEmail: adminUser?.email || '',
                    adminPassword: '', // Don't pre-fill password
                    adminFirstName: adminUser?.firstName || '',
                    adminLastName: adminUser?.lastName || '',
                    adminPhone: adminUser?.phone || '',
                    contactEmail: company.contactEmail || '',
                    contactPhone: company.contactPhone || '',
                    address: {
                        street: company.address?.street || '',
                        city: company.address?.city || '',
                        state: company.address?.state || '',
                        zipCode: company.address?.zipCode || '',
                        country: company.address?.country || 'USA'
                    }
                });
            }
        } catch (error) {
            console.error('Error fetching company details for edit:', error);
            toast.error('Failed to load company details for editing');

            // Fallback to basic data if API fails
            setFormData({
                companyName: company.name,
                companyCode: company.code,
                adminEmail: '',
                adminPassword: '',
                adminFirstName: '',
                adminLastName: '',
                adminPhone: '',
                contactEmail: company.contactEmail || '',
                contactPhone: company.contactPhone || '',
                address: {
                    street: company.address?.street || '',
                    city: company.address?.city || '',
                    state: company.address?.state || '',
                    zipCode: company.address?.zipCode || '',
                    country: company.address?.country || 'USA'
                }
            });
        }

        setActiveTab('create');
    };

    // Add cancel edit function
    // Add cancel edit function - FIXED VERSION
    const handleCancelEdit = () => {
        setIsEditing(false);
        setSelectedCompany(null);
        setFormData({
            companyName: '',
            companyCode: '',
            adminEmail: '',
            adminPassword: '',
            adminFirstName: '',
            adminLastName: '',
            adminPhone: '',
            contactEmail: '',
            contactPhone: '',
            address: {
                street: '',
                city: '',
                state: '',
                zipCode: '',
                country: 'USA'
            }
        });
    };

    // Fetch all companies
    const fetchCompanies = async () => {
        setCompaniesLoading(true);
        try {
            const response = await api.get('/api/superadmin/companies');
            console.log('Companies API response:', response.data);

            if (response.data.success) {
                // Access companies from data.companies
                const companiesData = response.data.data?.companies || [];
                setCompanies(Array.isArray(companiesData) ? companiesData : []);
            } else {
                setCompanies([]);
                toast.error(response.data.message || 'Failed to load companies');
            }
        } catch (error) {
            console.error('Error fetching companies:', error);
            setCompanies([]);
            toast.error('Failed to load companies');
        } finally {
            setCompaniesLoading(false);
        }
    };

    // Fetch company details
    // const fetchCompanyDetails = async (companyId) => {
    //     try {
    //         const response = await api.get(`/api/superadmin/companies/${companyId}`);
    //         console.log('Company details response:', response.data);

    //         if (response.data.success) {
    //             setCompanyDetails(response.data.data.company);
    //         } else {
    //             toast.error(response.data.message || 'Failed to load company details');
    //         }
    //     } catch (error) {
    //         console.error('Error fetching company details:', error);
    //         toast.error('Failed to load company details');
    //     }
    // };

    // Fetch company details
    const fetchCompanyDetails = async (companyId) => {
        try {
            const response = await api.get(`/api/superadmin/companies/${companyId}`);
            console.log('Company details response:', response.data);

            if (response.data.success) {
                setCompanyDetails(response.data.data.company);
                // Store the full response to access adminUsers
                setCompanyDetails(prev => ({
                    ...prev,
                    ...response.data.data,
                    adminUsers: response.data.data.adminUsers || []
                }));
            } else {
                toast.error(response.data.message || 'Failed to load company details');
            }
        } catch (error) {
            console.error('Error fetching company details:', error);
            toast.error('Failed to load company details');
        }
    };

    // Update company status
    const updateCompanyStatus = async (companyId, status) => {
        try {
            const response = await api.put(`/api/superadmin/companies/${companyId}/status`, { status });
            if (response.data.success) {
                toast.success(`Company ${status === 'ACTIVE' ? 'activated' : 'deactivated'} successfully`);
                fetchCompanies();
                if (companyDetails && companyDetails._id === companyId) {
                    fetchCompanyDetails(companyId);
                }
            } else {
                toast.error(response.data.message || 'Failed to update company status');
            }
        } catch (error) {
            console.error('Error updating company status:', error);
            toast.error('Failed to update company status');
        }
    };

    // Delete company
    const deleteCompany = async (companyId) => {
        if (!window.confirm('Are you sure you want to delete this company? This action cannot be undone.')) {
            return;
        }

        try {
            const response = await api.delete(`/api/superadmin/companies/${companyId}`);
            if (response.data.success) {
                toast.success('Company deleted successfully');
                fetchCompanies();
                if (companyDetails && companyDetails._id === companyId) {
                    setCompanyDetails(null);
                }
            } else {
                toast.error(response.data.message || 'Failed to delete company');
            }
        } catch (error) {
            console.error('Error deleting company:', error);
            toast.error('Failed to delete company');
        }
    };

    useEffect(() => {
        if (activeTab === 'manage') {
            fetchCompanies();
        }
    }, [activeTab]);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        console.log('Field changed:', name, value);

        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post('/api/superadmin/create-company', formData);

            if (response.data.success) {
                toast.success('Company created successfully!');
                // Reset form
                setFormData({
                    companyName: '',
                    companyCode: '',
                    adminEmail: '',
                    adminPassword: '',
                    adminFirstName: '',
                    adminLastName: '',
                    adminPhone: '',
                    contactEmail: '',
                    contactPhone: '',
                    address: {
                        street: '',
                        city: '',
                        state: '',
                        zipCode: '',
                        country: 'USA'
                    }
                });
                // Switch to manage tab to see the new company
                setActiveTab('manage');
            } else {
                toast.error(response.data.message || 'Failed to create company');
            }
        } catch (error) {
            console.error('Error creating company:', error);
            toast.error(error.response?.data?.message || 'Error creating company');
        } finally {
            setLoading(false);
        }
    };

    const CreateCompanyForm = memo(() => (
        <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                    {isEditing ? 'Edit Company' : 'Create New Company'}
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                    {isEditing ? 'Update company information' : 'Create a new company organization'}
                </p>

                {isEditing && (
                    <div className="mt-2">
                        <button
                            onClick={handleCancelEdit}
                            className="text-sm text-blue-600 hover:text-blue-800"
                        >
                            ← Back to Create New Company
                        </button>
                    </div>
                )}
            </div>

            <form onSubmit={isEditing ? handleEditCompany : handleSubmit} className="p-6 space-y-6">
                {/* Company Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Company Name *
                        </label>
                        <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter company name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Company Code *
                        </label>
                        <input
                            type="text"
                            name="companyCode"
                            value={formData.companyCode}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter company code"
                        />
                    </div>
                </div>

                {/* Admin Information */}
                <div className="border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Admin Account</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                First Name *
                            </label>
                            <input
                                type="text"
                                name="adminFirstName"
                                value={formData.adminFirstName}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter first name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Last Name *
                            </label>
                            <input
                                type="text"
                                name="adminLastName"
                                value={formData.adminLastName}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter last name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email *
                            </label>
                            <input
                                type="email"
                                name="adminEmail"
                                value={formData.adminEmail}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter admin email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password {!isEditing && '*'}
                            </label>
                            <input
                                type="password"
                                name="adminPassword"
                                value={formData.adminPassword}
                                onChange={handleChange}
                                required={!isEditing}
                                minLength="6"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder={isEditing ? "Leave blank to keep current password" : "Enter password"}
                            />
                            {isEditing && (
                                <p className="text-xs text-gray-500 mt-1">Leave blank to keep current password</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone
                            </label>
                            <input
                                type="tel"
                                name="adminPhone"
                                value={formData.adminPhone}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter phone number"
                            />
                        </div>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Contact Email
                            </label>
                            <input
                                type="email"
                                name="contactEmail"
                                value={formData.contactEmail}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter contact email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Contact Phone
                            </label>
                            <input
                                type="tel"
                                name="contactPhone"
                                value={formData.contactPhone}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter contact phone"
                            />
                        </div>
                    </div>
                </div>

                {/* Address Information */}
                {/* <div className="border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Address</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Street
                            </label>
                            <input
                                type="text"
                                name="address.street"
                                value={formData.address?.street || ''}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter street address"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                City
                            </label>
                            <input
                                type="text"
                                name="address.city"
                                value={formData.address.city}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter city"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                State
                            </label>
                            <input
                                type="text"
                                name="address.state"
                                value={formData.address.state}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter state"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                ZIP Code
                            </label>
                            <input
                                type="text"
                                name="address.zipCode"
                                value={formData.address.zipCode}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter ZIP code"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Country
                            </label>
                            <input
                                type="text"
                                name="address.country"
                                value={formData.address.country}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter country"
                            />
                        </div>
                    </div>
                </div> */}

                {/* Address Information - FIXED VERSION */}
                <div className="border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Address</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Street
                            </label>
                            <input
                                type="text"
                                name="address.street"
                                value={formData.address?.street || ''}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter street address"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                City
                            </label>
                            <input
                                type="text"
                                name="address.city"
                                value={formData.address?.city || ''}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter city"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                State
                            </label>
                            <input
                                type="text"
                                name="address.state"
                                value={formData.address?.state || ''}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter state"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                ZIP Code
                            </label>
                            <input
                                type="text"
                                name="address.zipCode"
                                value={formData.address?.zipCode || ''}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter ZIP code"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Country
                            </label>
                            <input
                                type="text"
                                name="address.country"
                                value={formData.address?.country || ''}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter country"
                            />
                        </div>
                    </div>
                </div>
                {/* Submit Button */}
                <div className="border-t pt-6">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (isEditing ? 'Updating Company...' : 'Creating Company...') : (isEditing ? 'Update Company' : 'Create Company')}
                    </button>
                </div>
            </form>
        </div>
    ));

    const ManageCompanies = () => (
        <div className="space-y-6">
            {/* Company List */}
            <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-800">Manage Companies</h2>
                    <p className="text-gray-600 text-sm mt-1">View and manage all companies</p>
                </div>

                <div className="p-6">
                    {companiesLoading ? (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            <p className="text-gray-500 mt-2">Loading companies...</p>
                        </div>
                    ) : companies.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-gray-500">No companies found</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {companies.map((company) => (
                                <div key={company._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-lg">{company.name}</h3>
                                            <div className="mt-2 space-y-1 text-sm text-gray-600">
                                                <p><strong>Code:</strong> {company.code}</p>
                                                <p><strong>Status:</strong>
                                                    <span className={`ml-2 px-2 py-1 rounded-full text-xs ${company.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                                                        company.status === 'INACTIVE' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {company.status}
                                                    </span>
                                                </p>
                                                <p><strong>Created:</strong> {new Date(company.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => fetchCompanyDetails(company._id)}
                                                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                                            >
                                                View
                                            </button>
                                            <button
                                                onClick={() => handleEditClick(company)}
                                                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => updateCompanyStatus(company._id, company.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE')}
                                                className={`px-3 py-1 rounded text-sm ${company.status === 'ACTIVE'
                                                    ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                                                    : 'bg-green-600 text-white hover:bg-green-700'
                                                    }`}
                                            >
                                                {company.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Company Details with Clear button */}
            {/* Company Details with Clear button */}
            {companyDetails && (
                <div className="bg-white shadow rounded-lg">
                    <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <h2 className="text-xl font-semibold text-gray-800">Company Details</h2>
                        <button
                            onClick={() => setCompanyDetails(null)}
                            className="bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600"
                        >
                            Clear
                        </button>
                    </div>

                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="font-semibold text-lg mb-4">Company Information</h3>
                                <div className="space-y-2">
                                    <p><strong>Name:</strong> {companyDetails.name}</p>
                                    <p><strong>Code:</strong> {companyDetails.code}</p>
                                    <p><strong>Status:</strong>
                                        <span className={`ml-2 px-2 py-1 rounded-full text-xs ${companyDetails.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                                            companyDetails.status === 'INACTIVE' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {companyDetails.status}
                                        </span>
                                    </p>
                                    <p><strong>Created:</strong> {new Date(companyDetails.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-lg mb-4">Contact Information</h3>
                                <div className="space-y-2">
                                    <p><strong>Contact Email:</strong> {companyDetails.contactEmail || 'N/A'}</p>
                                    <p><strong>Contact Phone:</strong> {companyDetails.contactPhone || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Admin Users Section - Updated */}
                        {companyDetails.adminUsers && companyDetails.adminUsers.length > 0 && (
                            <div className="mt-6">
                                <h3 className="font-semibold text-lg mb-4">Admin Users</h3>
                                <div className="space-y-4">
                                    {companyDetails.adminUsers.map((admin) => (
                                        <div key={admin._id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <p><strong>Name:</strong> {admin.firstName} {admin.lastName}</p>
                                                    <p><strong>Username:</strong> {admin.username}</p>
                                                    <p><strong>Email:</strong> {admin.email}</p>
                                                </div>
                                                <div>
                                                    <p><strong>Phone:</strong> {admin.phone || 'N/A'}</p>
                                                    <p><strong>Status:</strong>
                                                        <span className={`ml-2 px-2 py-1 rounded-full text-xs ${admin.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                            }`}>
                                                            {admin.isActive ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </p>
                                                    <p><strong>Last Updated:</strong> {new Date(admin.updatedAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Admin Users Section */}
                        {/* {response?.data?.data?.adminUsers && response.data.data.adminUsers.length > 0 && (
                            <div className="mt-6">
                                <h3 className="font-semibold text-lg mb-4">Admin Users</h3>
                                <div className="space-y-4">
                                    {response.data.data.adminUsers.map((admin) => (
                                        <div key={admin._id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <p><strong>Name:</strong> {admin.firstName} {admin.lastName}</p>
                                                    <p><strong>Username:</strong> {admin.username}</p>
                                                    <p><strong>Email:</strong> {admin.email}</p>
                                                </div>
                                                <div>
                                                    <p><strong>Phone:</strong> {admin.phone || 'N/A'}</p>
                                                    <p><strong>Status:</strong>
                                                        <span className={`ml-2 px-2 py-1 rounded-full text-xs ${admin.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                            }`}>
                                                            {admin.isActive ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </p>
                                                    <p><strong>Last Updated:</strong> {new Date(admin.updatedAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )} */}

                        {companyDetails.address && (
                            <div className="mt-6">
                                <h3 className="font-semibold text-lg mb-4">Address</h3>
                                <div className="space-y-2">
                                    <p><strong>Street:</strong> {companyDetails.address.street || 'N/A'}</p>
                                    <p><strong>City:</strong> {companyDetails.address.city || 'N/A'}</p>
                                    <p><strong>State:</strong> {companyDetails.address.state || 'N/A'}</p>
                                    <p><strong>ZIP Code:</strong> {companyDetails.address.zipCode || 'N/A'}</p>
                                    <p><strong>Country:</strong> {companyDetails.address.country || 'N/A'}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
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
                        {['create', 'manage'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${activeTab === tab
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                {tab === 'create' ? 'Create Company' : 'Manage Companies'}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content */}
                <div className="mt-8">
                    {activeTab === 'create' ? <CreateCompanyForm /> : <ManageCompanies />}
                </div>
            </div>
        </div>
    );
};

export default SuperAdmin;