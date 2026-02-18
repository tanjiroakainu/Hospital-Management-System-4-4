import React, { useState, useEffect } from 'react';
import { SecurityEvent } from '../../types';
import { filterSecurityEvents } from '../../utils/securityEventStorage';

const SecurityManagement: React.FC = () => {
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [filters, setFilters] = useState({
    eventType: '' as SecurityEvent['eventType'] | '',
    severity: '' as SecurityEvent['severity'] | '',
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    loadEvents();
  }, [filters]);

  const loadEvents = () => {
    const filterParams: any = {};
    if (filters.eventType) filterParams.eventType = filters.eventType;
    if (filters.severity) filterParams.severity = filters.severity;
    if (filters.startDate) filterParams.startDate = filters.startDate;
    if (filters.endDate) filterParams.endDate = filters.endDate;

    const filtered = filterSecurityEvents(filterParams);
    setEvents(filtered.slice(0, 100)); // Show last 100 events
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const getSeverityColor = (severity: SecurityEvent['severity']) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/20 text-white border border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-300 border border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'low': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default: return 'bg-gray-500/20 text-white border border-gray-500/30';
    }
  };

  const getEventTypeIcon = (type: SecurityEvent['eventType']) => {
    switch (type) {
      case 'login': return '🔐';
      case 'logout': return '🚪';
      case 'failed-login': return '⚠️';
      case 'permission-denied': return '🚫';
      case 'data-access': return '👁️';
      case 'data-modification': return '✏️';
      default: return '📋';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red mb-6 animate-red-glow">Security Management</h2>

      <div className="glass-diamond p-4 sm:p-6 rounded-xl mb-6 border border-red-500/20">
        <h3 className="text-xl font-bold text-white mb-4">Filters</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-white mb-2 text-sm">Event Type</label>
            <select
              name="eventType"
              value={filters.eventType}
              onChange={handleFilterChange}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
            >
              <option value="">All Types</option>
              <option value="login">Login</option>
              <option value="logout">Logout</option>
              <option value="failed-login">Failed Login</option>
              <option value="permission-denied">Permission Denied</option>
              <option value="data-access">Data Access</option>
              <option value="data-modification">Data Modification</option>
            </select>
          </div>
          <div>
            <label className="block text-white mb-2 text-sm">Severity</label>
            <select
              name="severity"
              value={filters.severity}
              onChange={handleFilterChange}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
            >
              <option value="">All Severities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div>
            <label className="block text-white mb-2 text-sm">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>
          <div>
            <label className="block text-white mb-2 text-sm">End Date</label>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {events.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No security events found
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="glass-diamond p-4 rounded-xl border border-red-500/20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <span className="text-2xl">{getEventTypeIcon(event.eventType)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="text-base sm:text-lg font-semibold text-white capitalize">
                        {event.eventType.replace('-', ' ')}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(event.severity)}`}>
                        {event.severity}
                      </span>
                    </div>
                    <p className="text-white text-sm sm:text-base mb-1">{event.description}</p>
                    <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-white">
                      {event.userId && <span>User: {event.userId}</span>}
                      {event.ipAddress && <span>IP: {event.ipAddress}</span>}
                      <span>{new Date(event.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SecurityManagement;
