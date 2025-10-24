
import React, { useState, useEffect, useRef } from 'react'
import { assessmentData } from './assessmentData'
import api from './services/api'
import SignatureCanvas from 'react-signature-canvas'

const AssessmentForm = ({ assignment, onSave, onSubmit, onClose }) => {
    const [formData, setFormData] = useState({})
    const [currentSection, setCurrentSection] = useState(0)
    const [saving, setSaving] = useState(false)
    const [showSectionMenu, setShowSectionMenu] = useState(false)
    const [signatureData, setSignatureData] = useState({})
    const signatureRefs = useRef({})


    const assessmentType = assignment.assessment.type
    const assessmentConfig = assessmentData.assessments.find(
        a => a.type === assessmentType
    )


    useEffect(() => {
        const initialFormData = assignment.assessment.formData ? { ...assignment.assessment.formData } : {};

        if (assessmentConfig?.headerFields?.fields) {
            assessmentConfig.headerFields.fields.forEach(row => {
                row.forEach(field => {
                    const headerKey = `header_${field.id}`;


                    if (field.value === 'dynamic' && !initialFormData[headerKey]) {
                        let dynamicValue = '';

                        if (field.type === 'current_date') {
                            dynamicValue = new Date().toLocaleDateString();
                        } else if (field.path) {
                            const path = field.path.split('.');
                            let value = assignment;
                            path.forEach(key => {
                                value = value?.[key];
                            });
                            dynamicValue = field.id === 'date_of_birth' && value ?
                                new Date(value).toLocaleDateString() : value || '';
                        }

                        if (dynamicValue) {
                            initialFormData[headerKey] = dynamicValue;
                        }
                    }
                });
            });
        }

        setFormData(initialFormData);


        const savedSignatures = {};
        if (assignment.assessment.formData) {
            Object.keys(assignment.assessment.formData).forEach(key => {

                if (key.toLowerCase().includes('signature') &&
                    assignment.assessment.formData[key] &&
                    assignment.assessment.formData[key].startsWith('data:image')) {
                    savedSignatures[key] = assignment.assessment.formData[key];
                }
            });
        }

        setSignatureData(savedSignatures);
    }, [assignment, assessmentConfig]);

    const getHeaderValue = (field) => {
        const headerKey = `header_${field.id}`;


        if (formData[headerKey] !== undefined && formData[headerKey] !== '') {
            return formData[headerKey];
        }

        if (field.value === 'dynamic') {
            if (field.type === 'current_date') {
                return new Date().toLocaleDateString();
            }
            if (field.path) {
                const path = field.path.split('.');
                let value = assignment;
                path.forEach(key => {
                    value = value?.[key];
                });
                return field.id === 'date_of_birth' && value ?
                    new Date(value).toLocaleDateString() : value || '';
            }
        }

        return '';
    };

    if (!assessmentConfig) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                    <div className="bg-red-100 border border-red-400 rounded p-4">
                        <p className="text-red-700">Form configuration not found for assessment type: {assessmentType}</p>
                        <button
                            onClick={onClose}
                            className="mt-4 bg-gray-500 text-white px-4 py-2 rounded w-full hover:bg-gray-600"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const handleFieldChange = (fieldId, value) => {
        setFormData(prev => ({
            ...prev,
            [fieldId]: value
        }))
    }


    const handleSignatureChange = (fieldId, signatureDataUrl) => {
        setSignatureData(prev => ({
            ...prev,
            [fieldId]: signatureDataUrl
        }))


        setFormData(prev => ({
            ...prev,
            [fieldId]: signatureDataUrl
        }))
    }

    const clearSignature = (fieldId) => {
        if (signatureRefs.current[fieldId]) {
            signatureRefs.current[fieldId].clear()
        }
        handleSignatureChange(fieldId, '')
    }

    useEffect(() => {
        // Wait a brief moment for the canvas refs to be available
        const timer = setTimeout(() => {
            Object.keys(signatureData).forEach(fieldId => {
                if (signatureRefs.current[fieldId] && signatureData[fieldId]) {
                    try {
                        signatureRefs.current[fieldId].fromDataURL(signatureData[fieldId]);
                    } catch (error) {
                        console.error('Error loading signature:', error);
                    }
                }
            });
        }, 100);

        return () => clearTimeout(timer);
    }, [signatureData]);

    const saveSignature = (fieldId) => {
        if (signatureRefs.current[fieldId]) {
            const signatureDataUrl = signatureRefs.current[fieldId].toDataURL()
            handleSignatureChange(fieldId, signatureDataUrl)
            alert('Signature saved successfully!')
        }
    }

    const handleSaveProgress = async () => {
        setSaving(true)
        try {
            // Include signature data in formData
            const formDataWithSignatures = {
                ...formData,
                ...signatureData
            }

            const response = await api.post(`/api/staff/assessment/save/${assignment._id}`, {
                formData: formDataWithSignatures
            })
            const data = response.data
            if (data.success) {
                alert('Progress saved successfully!')
            }
        } catch (error) {
            console.error('Error saving progress:', error)
            alert('Error saving progress')
        } finally {
            setSaving(false)
        }
    }

    const handleSubmitAssessment = async () => {
        if (window.confirm('Are you sure you want to submit this assessment? This action cannot be undone.')) {
            setSaving(true)
            try {
                // Include signature data in formData
                const formDataWithSignatures = {
                    ...formData,
                    ...signatureData
                }

                const response = await api.post(`/api/staff/assessment/submit/${assignment._id}`, {
                    formData: formDataWithSignatures,
                    scores: calculateScores(formData),
                    notes: "Assessment completed",
                    nextAssessmentDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                })
                const data = response.data
                if (data.success) {
                    alert('Assessment submitted successfully!')
                    onSubmit()
                }
            } catch (error) {
                console.error('Error submitting assessment:', error)
                alert('Error submitting assessment')
            } finally {
                setSaving(false)
            }
        }
    }

    const calculateScores = (data) => {
        return {
            screening: 0,
            total: 0,
            category: "Normal"
        }
    }

    const renderField = (field) => {
        if (field.image) {
            return (
                <div className="space-y-3">
                    {field.description && (
                        <p className="text-sm text-gray-600 mb-2">{field.description}</p>
                    )}
                    <div className="flex justify-center border border-gray-300 p-4 bg-white">
                        <img
                            src={field.image}
                            alt={field.label}
                            className="max-w-full h-auto max-h-96 object-contain"
                        />
                    </div>
                </div>
            )
        }

        switch (field.type) {
            case 'text':
            case 'input':
                return (
                    <input
                        type="text"
                        className="w-full px-2 py-1 border border-gray-400 rounded focus:outline-none focus:border-blue-500"
                        value={formData[field.id] || ''}
                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    />
                )

            case 'number':
                return (
                    <input
                        type="number"
                        className="w-full px-2 py-1 border border-gray-400 rounded focus:outline-none focus:border-blue-500"
                        value={formData[field.id] || ''}
                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    />
                )

            case 'textarea':
                return (
                    <textarea
                        className="w-full px-2 py-1 border border-gray-400 rounded focus:outline-none focus:border-blue-500 resize-vertical"
                        rows="3"
                        value={formData[field.id] || ''}
                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    />
                )

            case 'radio':
                return (
                    <div className="space-y-1">
                        {field.options.map(option => (
                            <label key={option} className="flex items-center">
                                <input
                                    type="radio"
                                    name={field.id}
                                    value={option}
                                    checked={formData[field.id] === option}
                                    onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                    className="mr-2 h-4 w-4 text-blue-600"
                                />
                                <span className="text-sm">{option}</span>
                            </label>
                        ))}
                    </div>
                )

            case 'checkbox':
                return (
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={formData[field.id] || false}
                            onChange={(e) => handleFieldChange(field.id, e.target.checked)}
                            className="mr-2 h-4 w-4 text-blue-600"
                        />
                        <span className="text-sm">Yes</span>
                    </label>
                )

            case 'select':
                return (
                    <select
                        className="w-full px-2 py-1 border border-gray-400 rounded focus:outline-none focus:border-blue-500"
                        value={formData[field.id] || ''}
                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    >
                        <option value="">Select an option</option>
                        {field.options.map(option => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                )

            case 'date':
                return (
                    <input
                        type="date"
                        className="w-full px-2 py-1 border border-gray-400 rounded focus:outline-none focus:border-blue-500"
                        value={formData[field.id] || ''}
                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    />
                )

            case 'group':
                return (
                    <div className="space-y-3 ml-4">
                        {field.fields.map(subField => (
                            <div key={subField.id} className="border-l-2 border-gray-300 pl-3">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {subField.label}
                                </label>
                                {renderField(subField)}
                            </div>
                        ))}
                    </div>
                )

            case 'table':
                return (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-800 text-sm">
                            <thead>
                                <tr className="bg-gray-100">
                                    {field.columns.map(column => (
                                        <th key={column} className="border border-gray-800 px-2 py-1 text-left font-normal">
                                            {column}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: field.rows }).map((_, rowIndex) => (
                                    <tr key={rowIndex}>
                                        {field.columns.map(column => (
                                            <td key={column} className="border border-gray-800 px-2 py-1">
                                                <input
                                                    type="text"
                                                    className="w-full border-none focus:outline-none px-1 py-0"
                                                    value={formData[`${field.id}_${rowIndex}_${column}`] || ''}
                                                    onChange={(e) => handleFieldChange(
                                                        `${field.id}_${rowIndex}_${column}`,
                                                        e.target.value
                                                    )}
                                                />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )


            case 'signature':
                return (
                    <div className="space-y-3">
                        <div className="border border-gray-400 rounded p-4 bg-white">
                            <SignatureCanvas
                                ref={(ref) => {
                                    signatureRefs.current[field.id] = ref;
                                    // Load saved signature when ref is available
                                    if (ref && signatureData[field.id]) {
                                        ref.fromDataURL(signatureData[field.id]);
                                    }
                                }}
                                penColor="black"
                                canvasProps={{
                                    width: 500,
                                    height: 200,
                                    className: 'signature-canvas border border-gray-300 w-full'
                                }}
                            />
                            <div className="flex space-x-2 mt-3">
                                <button
                                    type="button"
                                    onClick={() => clearSignature(field.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                                >
                                    Clear
                                </button>
                                <button
                                    type="button"
                                    onClick={() => saveSignature(field.id)}
                                    className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                                >
                                    Save Signature
                                </button>
                            </div>
                            {signatureData[field.id] && (
                                <div className="mt-3">
                                    <p className="text-sm text-green-600 mb-2">Signature saved!</p>
                                    <img
                                        src={signatureData[field.id]}
                                        alt="Saved signature"
                                        className="border border-gray-300 max-w-xs"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )

            default:
                return (
                    <div className="bg-yellow-100 border border-yellow-400 rounded p-2">
                        <p className="text-yellow-700 text-sm">Unsupported field type: {field.type}</p>
                    </div>
                )
        }
    }

    const currentSectionData = assessmentConfig.sections[currentSection]

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
            <div className="bg-white rounded shadow-xl w-full max-w-4xl h-[95vh] flex flex-col">

                <div className="bg-white border-b border-gray-300 p-4 flex-shrink-0">
                    <div className="flex justify-between items-start">
                        <div className="flex-1">
                            <h1 className="text-xl font-bold text-gray-900 text-center">
                                {assessmentConfig.name} - v.{assessmentConfig.version}
                            </h1>


                            {assessmentConfig.headerFields?.fields.map((row, rowIndex) => (
                                <div
                                    key={rowIndex}
                                    className={`${rowIndex === 0 ? 'mt-4' : 'mt-2'} grid gap-4 text-sm ${row.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}
                                >
                                    {row.map(field => (
                                        <div key={field.id}>
                                            <label className="font-medium">{field.label}</label>
                                            <div className="border-b border-gray-400 mt-1">
                                                <input
                                                    type="text"
                                                    className="w-full border-none focus:outline-none px-1 py-1 bg-transparent"
                                                    value={getHeaderValue(field)}
                                                    onChange={(e) => handleFieldChange(`header_${field.id}`, e.target.value)}
                                                    placeholder={`Enter ${field.label.toLowerCase().replace(':', '')}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 ml-4 flex-shrink-0 text-2xl"
                        >
                            ✕
                        </button>
                    </div>


                    <div className="mt-4">
                        <div className="hidden sm:flex flex-wrap gap-1">
                            {assessmentConfig.sections.map((section, index) => (
                                <button
                                    key={section.name}
                                    onClick={() => setCurrentSection(index)}
                                    className={`px-3 py-1 rounded text-sm border ${currentSection === index
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                        }`}
                                >
                                    {section.name}
                                </button>
                            ))}
                        </div>


                        <div className="sm:hidden">
                            <button
                                onClick={() => setShowSectionMenu(!showSectionMenu)}
                                className="w-full bg-gray-100 text-gray-700 px-3 py-2 rounded text-sm border border-gray-300 flex justify-between items-center"
                            >
                                <span>{currentSectionData.name}</span>
                                <span>▼</span>
                            </button>

                            {showSectionMenu && (
                                <div className="absolute left-2 right-2 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-60 overflow-y-auto">
                                    {assessmentConfig.sections.map((section, index) => (
                                        <button
                                            key={section.name}
                                            onClick={() => {
                                                setCurrentSection(index)
                                                setShowSectionMenu(false)
                                            }}
                                            className={`w-full text-left px-4 py-2 border-b border-gray-200 last:border-b-0 ${currentSection === index
                                                ? 'bg-blue-50 text-blue-600'
                                                : 'text-gray-700 hover:bg-gray-50'
                                                }`}
                                        >
                                            {section.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>


                <div className="bg-gray-100 px-4 py-2 flex-shrink-0 border-b border-gray-300">
                    <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>
                            Page {currentSection + 1} of {assessmentConfig.sections.length}
                        </span>
                        <span className="font-medium">
                            {Math.round(((currentSection + 1) / assessmentConfig.sections.length) * 100)}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-1.5 mt-1">
                        <div
                            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${((currentSection + 1) / assessmentConfig.sections.length) * 100}%` }}
                        ></div>
                    </div>
                </div>


                <div className="flex-1 overflow-hidden bg-gray-50">
                    <div className="h-full overflow-y-auto">
                        <div className="p-4">

                            <div className="bg-white border border-gray-300 p-3 mb-4">
                                <h2 className="text-lg font-bold text-gray-900">
                                    {currentSectionData.name}
                                </h2>
                            </div>

                            {currentSectionData.image && (
                                <div className="bg-white border border-gray-300 p-4 mb-4 flex justify-center">
                                    <img
                                        src={currentSectionData.image}
                                        alt={currentSectionData.name}
                                        className="max-w-full h-auto max-h-64 object-contain"
                                    />
                                </div>
                            )}


                            <div className="space-y-4">
                                {currentSectionData.fields.map(field => (
                                    <div key={field.id} className="bg-white border border-gray-300 p-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            {field.label}
                                        </label>
                                        <div className="mt-1">
                                            {renderField(field)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 text-center text-xs text-gray-500">
                                Page {currentSection + 1} of {assessmentConfig.sections.length}
                            </div>
                        </div>
                    </div>
                </div>


                <div className="bg-gray-100 px-4 py-3 border-t border-gray-300 flex-shrink-0">
                    <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">

                        <div className="flex space-x-2 w-full sm:w-auto">
                            {currentSection > 0 && (
                                <button
                                    onClick={() => setCurrentSection(currentSection - 1)}
                                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 flex-1 sm:flex-none text-sm"
                                >
                                    ← Previous
                                </button>
                            )}
                            {currentSection < assessmentConfig.sections.length - 1 && (
                                <button
                                    onClick={() => setCurrentSection(currentSection + 1)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex-1 sm:flex-none text-sm"
                                >
                                    Next →
                                </button>
                            )}
                        </div>

                        <div className="flex space-x-2 w-full sm:w-auto">
                            <button
                                onClick={handleSaveProgress}
                                disabled={saving}
                                className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 disabled:opacity-50 flex-1 sm:flex-none text-sm"
                            >
                                {saving ? 'Saving...' : 'Save Progress'}
                            </button>
                            {currentSection === assessmentConfig.sections.length - 1 && (
                                <button
                                    onClick={handleSubmitAssessment}
                                    disabled={saving}
                                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50 flex-1 sm:flex-none text-sm"
                                >
                                    {saving ? 'Submitting...' : 'Submit Assessment'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AssessmentForm