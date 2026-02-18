import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ComplianceReport } from '../../types';
import { getComplianceReports, saveComplianceReport, deleteComplianceReport } from '../../utils/complianceReportStorage';

const ComplianceReports: React.FC = () => {
  const { currentUser } = useAuth();
  const [reports, setReports] = useState<ComplianceReport[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    reportType: 'hipaa' as ComplianceReport['reportType'],
    period: '',
    findings: '',
    recommendations: '',
  });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    const allReports = getComplianceReports();
    setReports(allReports.sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime()));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const report: ComplianceReport = {
      id: Date.now().toString(),
      reportType: formData.reportType,
      period: formData.period,
      generatedBy: currentUser.id,
      generatedAt: new Date().toISOString(),
      findings: formData.findings.split('\n').filter(f => f.trim()),
      recommendations: formData.recommendations.split('\n').filter(r => r.trim()),
      status: 'draft',
    };

    saveComplianceReport(report);
    setShowAddForm(false);
    setFormData({ reportType: 'hipaa', period: '', findings: '', recommendations: '' });
    loadReports();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      deleteComplianceReport(id);
      loadReports();
    }
  };

  const getStatusColor = (status: ComplianceReport['status']) => {
    switch (status) {
      case 'draft': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'final': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'archived': return 'bg-gray-500/20 text-white border border-gray-500/30';
      default: return 'bg-gray-500/20 text-white border border-gray-500/30';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Compliance Reports</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Generate Report'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Generate Compliance Report</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Report Type</label>
                <select
                  name="reportType"
                  value={formData.reportType}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                >
                  <option value="hipaa">HIPAA Compliance</option>
                  <option value="audit">Audit Report</option>
                  <option value="security">Security Compliance</option>
                  <option value="data-retention">Data Retention</option>
                </select>
              </div>
              <div>
                <label className="block text-white mb-2">Period</label>
                <input
                  type="text"
                  name="period"
                  value={formData.period}
                  onChange={handleChange}
                  placeholder="e.g., Q1 2024"
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-white mb-2">Findings (one per line)</label>
              <textarea
                name="findings"
                value={formData.findings}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Recommendations (one per line)</label>
              <textarea
                name="recommendations"
                value={formData.recommendations}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Generate Report
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {reports.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No compliance reports found
          </div>
        ) : (
          reports.map((report) => (
            <div
              key={report.id}
              className="glass-diamond p-4 sm:p-6 rounded-xl border border-red-500/20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white uppercase">
                      {report.reportType.replace('-', ' ')} Report
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </div>
                  <p className="text-white">Period: {report.period}</p>
                  <p className="text-sm text-white">
                    Generated: {new Date(report.generatedAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(report.id)}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500/20 text-white border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all"
                >
                  Delete
                </button>
              </div>
              <div className="mb-4">
                <h4 className="text-white font-semibold mb-2">Findings:</h4>
                <ul className="list-disc list-inside space-y-1 text-white">
                  {report.findings.map((finding, idx) => (
                    <li key={idx}>{finding}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">Recommendations:</h4>
                <ul className="list-disc list-inside space-y-1 text-white">
                  {report.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ComplianceReports;
