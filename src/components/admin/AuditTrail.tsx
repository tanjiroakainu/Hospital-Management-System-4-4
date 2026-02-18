import React, { useState, useEffect } from 'react';
import type { AuditTrail } from '../../types';
import { filterAuditTrails } from '../../utils/auditTrailStorage';
import { getUsers } from '../../utils/storage';

const AuditTrail: React.FC = () => {
  const [audits, setAudits] = useState<AuditTrail[]>([]);
  const [filters, setFilters] = useState({
    userId: '',
    resourceType: '',
    action: '',
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    loadAudits();
  }, [filters]);

  const loadAudits = () => {
    const filtered = filterAuditTrails(filters);
    setAudits(filtered);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const clearFilters = () => {
    setFilters({
      userId: '',
      resourceType: '',
      action: '',
      startDate: '',
      endDate: '',
    });
  };

  const getUserName = (userId: string) => {
    const users = getUsers();
    return users.find(u => u.id === userId)?.name || 'Unknown';
  };

  const getActionColor = (action: string) => {
    if (action.includes('Delete') || action.includes('Remove')) return 'text-red-600';
    if (action.includes('Create') || action.includes('Add')) return 'text-red-600';
    if (action.includes('Update') || action.includes('Edit')) return 'text-red-600';
    return 'text-white';
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Audit Trail</h2>
      </div>

      <div className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
        <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">Filters</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">User</label>
            <input
              type="text"
              name="userId"
              value={filters.userId}
              onChange={handleFilterChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              placeholder="User ID"
            />
          </div>
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Resource Type</label>
            <input
              type="text"
              name="resourceType"
              value={filters.resourceType}
              onChange={handleFilterChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              placeholder="e.g., Appointment, User"
            />
          </div>
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Action</label>
            <input
              type="text"
              name="action"
              value={filters.action}
              onChange={handleFilterChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              placeholder="e.g., Create, Update"
            />
          </div>
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
            />
          </div>
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">End Date</label>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target.5 sm:py-3 bg-black/30 backdrop-blur-sm text-white rounded-lg text-sm sm:text-base font-semibold hover:bg-gray-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4">
        <div className="text-sm sm:text-base text-white">
          Showing {audits.length} audit trail entries
        </div>
        {audits.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No audit trail entries found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full glass-diamond rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
              <thead className="bg-black/30 backdrop-blur-sm">
                <tr>
                  <th className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-left text-xs sm:text-sm font-semibold text-white">Timestamp</th>
                  <th className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-left text-xs sm:text-sm font-semibold text-white">User</th>
                  <th className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-left text-xs sm:text-sm font-semibold text-white">Action</th>
                  <th className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-left text-xs sm:text-sm font-semibold text-white">Resource</th>
                  <th className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-left text-xs sm:text-sm font-semibold text-white">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {audits.map(audit => (
                  <tr key={audit.id} className="hover:bg-black/30 backdrop-blur-sm">
                    <td className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-xs sm:text-sm text-white">
                      {new Date(audit.timestamp).toLocaleString()}
                    </td>
                    <td className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-xs sm:text-sm text-white">
                      {getUserName(audit.userId)} ({audit.userRole})
                    </td>
                    <td className={`px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-xs sm:text-sm font-semibold ${getActionColor(audit.action)}`}>
                      {audit.action}
                    </td>
                    <td className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-xs sm:text-sm text-white">
                      {audit.resourceType} ({audit.resourceId.slice(0, 8)}...)
                    </td>
                    <td className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target sm:py-3 text-xs sm:text-sm text-white">
                      {audit.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditTrail;
