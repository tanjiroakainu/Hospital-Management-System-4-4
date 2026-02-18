import React, { useState, useEffect } from 'react';
import { User, UserRole, Doctor, Nurse, Patient } from '../../types';
import { getUsers, saveUser, deleteUser } from '../../utils/storage';

const saveUserPassword = (email: string, password: string): void => {
  const passwords = JSON.parse(localStorage.getItem('userPasswords') || '{}');
  passwords[email] = password;
  localStorage.setItem('userPasswords', JSON.stringify(passwords));
};

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient' as UserRole,
    specialization: '',
    licenseNumber: '',
    department: '',
    dateOfBirth: '',
    phoneNumber: '',
    address: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const allUsers = getUsers();
    setUsers(allUsers);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const existingUsers = getUsers();
    if (existingUsers.some(u => u.email === formData.email)) {
      setError('Email already exists');
      return;
    }

    let newUser: User | Doctor | Nurse | Patient;

    if (formData.role === 'doctor') {
      newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: 'doctor',
        specialization: formData.specialization,
        licenseNumber: formData.licenseNumber,
        department: formData.department,
        createdAt: new Date().toISOString(),
      } as Doctor;
    } else if (formData.role === 'nurse') {
      newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: 'nurse',
        licenseNumber: formData.licenseNumber,
        department: formData.department,
        createdAt: new Date().toISOString(),
      } as Nurse;
    } else {
      newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: 'patient',
        dateOfBirth: formData.dateOfBirth,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        createdAt: new Date().toISOString(),
      } as Patient;
    }

    saveUser(newUser);
    // Save password
    if (formData.password) {
      saveUserPassword(formData.email, formData.password);
    }
    setSuccess(`${formData.role.charAt(0).toUpperCase() + formData.role.slice(1)} added successfully`);
    setShowAddForm(false);
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'patient',
      specialization: '',
      licenseNumber: '',
      department: '',
      dateOfBirth: '',
      phoneNumber: '',
      address: '',
    });
    loadUsers();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(id);
      loadUsers();
      setSuccess('User deleted successfully');
    }
  };

  const filteredUsers = (role: string) => users.filter(u => u.role === role);

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold">User Management</h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white border-none rounded cursor-pointer hover:bg-green-600 transition-colors">
          {showAddForm ? 'Cancel' : 'Add User'}
        </button>
      </div>

      {success && <div className="p-4 bg-green-500/20 text-green-300 border border-green-500/30 rounded mb-4">{success}</div>}
      {error && <div className="p-4 bg-red-500/20 text-white border border-red-500/30 rounded mb-4">{error}</div>}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-8 rounded-lg shadow-md mb-8">
          <h3 className="mb-6 text-white text-xl font-bold">Add New User</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="flex flex-col">
              <label className="mb-2 text-white font-medium">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-2 text-white font-medium">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-2 text-white font-medium">Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
                minLength={6}
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-2 text-white font-medium">Role *</label>
              <select name="role" value={formData.role} onChange={handleChange} className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500" required>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="nurse">Nurse</option>
              </select>
            </div>
          </div>

          {formData.role === 'doctor' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">Specialization *</label>
                  <input
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">License Number *</label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">Department *</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
            </>
          )}

          {formData.role === 'nurse' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">License Number *</label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">Department *</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
            </>
          )}

          {formData.role === 'patient' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">Phone Number *</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-white font-medium">Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
            </>
          )}

          <button type="submit" className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white border-none rounded cursor-pointer mt-4 hover:bg-blue-600 transition-colors">
            Add User
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white mb-4 pb-2 border-b-2 border-blue-500 text-xl font-semibold">Doctors ({filteredUsers('doctor').length})</h3>
          <div className="flex flex-col gap-4">
            {filteredUsers('doctor').map(user => (
              <div key={user.id} className="glass-diamond p-4 rounded-lg shadow-md flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <strong className="text-white text-lg">{user.name}</strong>
                  <span className="text-white text-sm">{user.email}</span>
                  {(user as Doctor).specialization && (
                    <span className="text-white text-sm">Specialization: {(user as Doctor).specialization}</span>
                  )}
                  {(user as Doctor).department && (
                    <span className="text-white text-sm">Department: {(user as Doctor).department}</span>
                  )}
                </div>
                <button onClick={() => handleDelete(user.id)} className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white border-none rounded cursor-pointer text-sm hover:bg-red-600 transition-colors">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-white mb-4 pb-2 border-b-2 border-blue-500 text-xl font-semibold">Nurses ({filteredUsers('nurse').length})</h3>
          <div className="flex flex-col gap-4">
            {filteredUsers('nurse').map(user => (
              <div key={user.id} className="glass-diamond p-4 rounded-lg shadow-md flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <strong className="text-white text-lg">{user.name}</strong>
                  <span className="text-white text-sm">{user.email}</span>
                  {(user as Nurse).department && (
                    <span className="text-white text-sm">Department: {(user as Nurse).department}</span>
                  )}
                </div>
                <button onClick={() => handleDelete(user.id)} className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white border-none rounded cursor-pointer text-sm hover:bg-red-600 transition-colors">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-white mb-4 pb-2 border-b-2 border-blue-500 text-xl font-semibold">Patients ({filteredUsers('patient').length})</h3>
          <div className="flex flex-col gap-4">
            {filteredUsers('patient').map(user => (
              <div key={user.id} className="glass-diamond p-4 rounded-lg shadow-md flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <strong className="text-white text-lg">{user.name}</strong>
                  <span className="text-white text-sm">{user.email}</span>
                  {(user as Patient).phoneNumber && (
                    <span className="text-white text-sm">Phone: {(user as Patient).phoneNumber}</span>
                  )}
                </div>
                <button onClick={() => handleDelete(user.id)} className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white border-none rounded cursor-pointer text-sm hover:bg-red-600 transition-colors">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
