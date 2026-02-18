import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { VitalSigns } from '../../types';
import { getVitalSignsByPatientId } from '../../utils/vitalSignsStorage';

const TestResults: React.FC = () => {
  const { currentUser } = useAuth();
  const [vitalSigns, setVitalSigns] = useState<VitalSigns[]>([]);

  useEffect(() => {
    if (currentUser) {
      loadVitalSigns();
    }
  }, [currentUser]);

  const loadVitalSigns = () => {
    if (currentUser) {
      const patientVitals = getVitalSignsByPatientId(currentUser.id);
      setVitalSigns(patientVitals.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <h2 className="text-white mb-8 text-2xl font-bold">Vital Signs & Test Results</h2>

      <div className="flex flex-col gap-4">
        {vitalSigns.map(vitals => (
          <div key={vitals.id} className="glass-diamond p-6 rounded-lg shadow-md">
            <h4 className="text-white text-lg font-semibold mb-4">
              Recorded: {new Date(vitals.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg">
                <div className="text-sm text-white mb-1">Blood Pressure</div>
                <div className="text-xl font-semibold text-red-600">{vitals.bloodPressure}</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="text-sm text-white mb-1">Heart Rate</div>
                <div className="text-xl font-semibold text-red-600">{vitals.heartRate} bpm</div>
              </div>
              <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg">
                <div className="text-sm text-white mb-1">Temperature</div>
                <div className="text-xl font-semibold text-orange-600">{vitals.temperature}°F</div>
              </div>
              {vitals.weight && (
                <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg">
                  <div className="text-sm text-white mb-1">Weight</div>
                  <div className="text-xl font-semibold text-red-600">{vitals.weight} lbs</div>
                </div>
              )}
              {vitals.height && (
                <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg">
                  <div className="text-sm text-white mb-1">Height</div>
                  <div className="text-xl font-semibold text-red-600">{vitals.height} in</div>
                </div>
              )}
            </div>
            {vitals.notes && (
              <div className="mt-4 pt-4 border-t border-red-500/30">
                <span className="font-semibold text-white">Notes: </span>
                <span className="text-white">{vitals.notes}</span>
              </div>
            )}
          </div>
        ))}
        {vitalSigns.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No vital signs records available.</p>
            <p className="mt-2">Your vital signs will appear here after nurse check-ins.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestResults;
