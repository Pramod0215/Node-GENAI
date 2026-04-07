import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Patient } from '@/types';
import { patientService } from '../services/patientService';
import { usePatients } from '../hooks/usePatients';

const PatientsListPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  const { patients, setPatients } = usePatients();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      const mockPatients: Patient[] = [
        {
          id: '1',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
          phone: '123-456-7890',
          dateOfBirth: '1990-01-15',
          gender: 'male',
          address: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      setPatients(mockPatients);
    } catch (error) {
      console.error('Failed to fetch patients:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const filtered = patients.filter(
      (patient) =>
        patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPatients(filtered);
  }, [searchTerm, patients]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Patients</h1>
          <p className="text-gray-600 mt-2">Manage and view all patients</p>
        </div>
        <button
          onClick={() => navigate('/patients/new')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          + Add Patient
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {isLoading ? (
          <div className="p-6 text-center text-gray-600">
            Loading patients...
          </div>
        ) : filteredPatients.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Phone</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Gender</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-800">
                      {patient.firstName} {patient.lastName}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{patient.email}</td>
                  <td className="px-6 py-4 text-gray-600">{patient.phone}</td>
                  <td className="px-6 py-4 text-gray-600 capitalize">{patient.gender}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => navigate(`/patients/${patient.id}`)}
                      className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                    >
                      View
                    </button>
                    <span className="mx-2 text-gray-400">|</span>
                    <button
                      onClick={() => navigate(`/patients/${patient.id}/edit`)}
                      className="text-orange-600 hover:text-orange-800 font-semibold text-sm"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center text-gray-600">
            {searchTerm ? 'No patients found matching your search.' : 'No patients yet. Create one to get started.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientsListPage;
