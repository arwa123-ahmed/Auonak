import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaCalendarAlt, FaMapMarkerAlt, FaPhone, FaEnvelope, FaUpload, FaIdCard } from 'react-icons/fa';
import passport from '../../images/passport1.webp';
import idCardImg from '../../images/national id.avif';

const UpdateProfilePage = () => {
    const navigate = useNavigate();
    


    // Initial data (can be fetched from API)
    const [formData, setFormData] = useState({
        name: "User Name",
        nationalId: "123456789",
        age: 30,
        location: {
            country: "Egypt",
            city: "Cairo",
            area: "Mokattam",
            gps: "40.7128° N, 74.0060° W",
        },
        phone: "+2012344567890",
        email: "user@example.com",
    });

    const [profilePicture, setProfilePicture] = useState('https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80');
    const [newProfilePicture, setNewProfilePicture] = useState(null);
    const [documents, setDocuments] = useState([
        { id: 1, name: 'ID Card', file: null, preview: idCardImg },
        { id: 2, name: 'Passport', file: null, preview: passport }
    ]);

    const [errors, setErrors] = useState({});

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        
    };

    const handleProfilePictureChange = (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 5 * 1024 * 1024 && ['image/jpeg', 'image/png'].includes(file.type)) {
            setNewProfilePicture(file);
            setProfilePicture(URL.createObjectURL(file));
        } else {
            alert('Please select a valid image file (JPEG/PNG) under 5MB.');
        }
    };

    const handleDocumentChange = (id, e) => {
        const file = e.target.files[0];
        if (file && file.size <= 10 * 1024 * 1024 && ['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)) {
            setDocuments(documents.map(doc =>
                doc.id === id ? { ...doc, file, preview: URL.createObjectURL(file) } : doc
            ));
        } else {
            alert('Please select a valid file (JPEG/PNG/PDF) under 10MB.');
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.fullName = 'Full Name is required.';
        if (!formData.email.trim()) newErrors.email = 'Email is required.';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email format is invalid.';
        if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required.';
        if (!formData.age || isNaN(formData.age) || formData.age < 1 || formData.age > 120) newErrors.age = 'Age must be a number between 1 and 120.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (validateForm()) {
            // Here you would send the data to the API
            console.log('Form Data:', formData);
            console.log('New Profile Picture:', newProfilePicture);
            console.log('Documents:', documents);
            alert('Changes saved successfully!');
            navigate("/profile");
        }
    };

    return (
        <div className="min-h-screen p-4 md:p-8" >
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
                <h1 className="text-3xl font-bold text-green-600 mb-8 text-center">Update Profile</h1>

                <form className="space-y-6">
                    {/* Profile Picture Section */}
                    <div className="text-center">
                        <label className="block text-lg font-semibold text-gray-700 mb-4">Profile Picture</label>
                        <div className="relative inline-block">
                            <img
                                src={profilePicture}
                                alt="Profile"
                                className="w-24 h-24 rounded-full border-4 border-green-600 shadow-lg mx-auto"
                            />
                            <label className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full cursor-pointer hover:bg-green-700 transition-colors duration-300">
                                <FaUpload />
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProfilePictureChange}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <FaUser className="mr-2 text-green-600" /> Full Name
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300 ${errors.fullName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Enter your full name"
                            />
                            {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <FaCalendarAlt className="mr-2 text-green-600" /> Age
                            </label>
                            <input
                                type="number"
                                name="age"
                                value={formData.age}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300 ${errors.age ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Enter your age"
                            />
                            {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <FaMapMarkerAlt className="mr-2 text-green-600" /> Location
                            </label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300"
                                    placeholder="Country"
                                />
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300"
                                    placeholder="City"
                                />
                                <input
                                    type="text"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300"
                                    placeholder="Area"
                                />
                                <input
                                    type="text"
                                    name="gps"
                                    value={formData.gps}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300"
                                    placeholder="GPS Coordinates"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <FaPhone className="mr-2 text-green-600" /> Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300 ${errors.phone ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Enter your phone number"
                            />
                            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <FaEnvelope className="mr-2 text-green-600" /> Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-300 ${errors.email ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="Enter your email"
                            />
                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                        </div>
                    </div>

                    {/* Documents Section */}
                    <div>
                        <label className="block text-lg font-semibold text-gray-700 mb-4">Official Documents</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {documents.map(doc => (
                                <div key={doc.id} className="text-center">
                                    <img
                                        src={doc.preview}
                                        alt={doc.name}
                                        className="w-32 h-32 object-cover rounded-lg border border-gray-300 mx-auto mb-2"
                                    />
                                    <p className="text-sm text-gray-600 mb-2">{doc.name}</p>
                                    <label className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg cursor-pointer hover:bg-green-700 transition-colors duration-300">
                                        <FaUpload className="mr-2" /> Replace
                                        <input
                                            type="file"
                                            accept="image/*,application/pdf"
                                            onChange={(e) => handleDocumentChange(doc.id, e)}
                                            className="hidden"
                                        />
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>



                    {/* Save Button */}
                    <div className="text-center">
                        <button
                            type="button"
                            onClick={handleSave}
                            className="bg-green-600 text-white px-8 py-2 rounded-lg font-semibold shadow-lg hover:bg-green-700 hover:shadow-xl transition-all duration-300"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateProfilePage;
