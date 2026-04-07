import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Appointment } from '@/types';
import { useAppointments } from '../hooks/useAppointments';
import { formatDate, formatDateTime } from '@/utils/helpers';

const AppointmentsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all');
  const { appointments, setAppointments, deleteAppointment } = useAppointments();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      const mockAppointments: Appointment[] = [
        {
          id: '1',
          patientId: '1',
          doctorId: '1',
          appointmentDate: new Date().toISOString().split('T')[0],
          appointmentTime: '10:00 AM',
          reason: 'Regular Checkup',
          status: 'scheduled',
          createdAt: new Date().toISOString(),
        },
      ];
      setAppointments(mockAppointments);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAppointments = appointments.filter(
    (apt) => filterStatus === 'all' || apt.status === filterStatus
  );

  const handleCancel = async (id: string) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      deleteAppointment(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Appointments</h1>
          <p className="text-gray-600 mt-2">Manage all your appointments</p>
        </div>
        <button
          onClick={() => navigate('/appointments/book')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          + Book Appointment
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-md p-4 flex gap-2 flex-wrap">
        {(['all', 'scheduled', 'completed', 'cancelled'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
              filterStatus === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center text-gray-600 p-6">Loading appointments...</div>
        ) : filteredAppointments.length > 0 ? (
          filteredAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-lg font-semibold text-gray-800">{appointment.reason}</p>
                  <p className="text-gray-600 mt-1">
                    📅 {formatDate(appointment.appointmentDate)} • 🕐 {appointment.appointmentTime}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Patient ID: {appointment.patientId} | Doctor ID: {appointment.doctorId}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`px-4 py-2 rounded-full font-semibold text-sm capitalize ${
                      appointment.status === 'scheduled'
                        ? 'bg-blue-100 text-blue-700'
                        : appointment.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {appointment.status}
                  </span>
                  {appointment.status === 'scheduled' && (
                    <button
                      onClick={() => handleCancel(appointment.id)}
                      className="text-red-600 hover:text-red-800 font-semibold text-sm"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-600 p-6 bg-white rounded-lg">
            No appointments found
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;
