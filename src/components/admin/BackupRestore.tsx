import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Backup } from '../../types';
import { saveBackup, getBackups, deleteBackup, restoreBackup } from '../../utils/backupStorage';

const BackupRestore: React.FC = () => {
  const { currentUser } = useAuth();
  const [backups, setBackups] = useState<Backup[]>([]);
  const [backupName, setBackupName] = useState('');
  const [backupDescription, setBackupDescription] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadBackups();
  }, []);

  const loadBackups = () => {
    setBackups(getBackups());
  };

  const handleCreateBackup = () => {
    if (!backupName.trim()) {
      setError('Please enter a backup name');
      return;
    }

    try {
      // Collect all localStorage data
      const allData: Record<string, any> = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) {
          try {
            allData[key] = JSON.parse(localStorage.getItem(key) || '[]');
          } catch {
            allData[key] = localStorage.getItem(key);
          }
        }
      }

      const backup: Backup = {
        id: Date.now().toString(),
        name: backupName,
        description: backupDescription,
        createdBy: currentUser?.id || '',
        createdAt: new Date().toISOString(),
        data: allData,
        size: JSON.stringify(allData).length,
      };

      saveBackup(backup);
      setBackups([...backups, backup]);
      setBackupName('');
      setBackupDescription('');
      setSuccess('Backup created successfully');
      setError('');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to create backup');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleRestore = (backup: Backup) => {
    if (!window.confirm(`Are you sure you want to restore backup "${backup.name}"? This will overwrite current data.`)) {
      return;
    }

    try {
      restoreBackup(backup);
      setSuccess('Backup restored successfully');
      setError('');
      setTimeout(() => {
        setSuccess('');
        window.location.reload();
      }, 2000);
    } catch (err) {
      setError('Failed to restore backup');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Are you sure you want to delete this backup?')) {
      return;
    }
    deleteBackup(id);
    loadBackups();
    setSuccess('Backup deleted successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Backup & Restore</h2>
      </div>

      {success && (
        <div className="p-3 sm:p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded mb-4 sm:mb-6 animate-fadeIn">
          {success}
        </div>
      )}
      {error && (
        <div className="p-3 sm:p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded mb-4 sm:mb-6 animate-shake">
          {error}
        </div>
      )}

      <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
        <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">Create Backup</h3>
        <div className="space-y-3 sm:space-y-4">
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Backup Name *</label>
            <input
              type="text"
              value={backupName}
              onChange={(e) => setBackupName(e.target.value)}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              placeholder="e.g., Daily Backup - 2024"
            />
          </div>
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Description</label>
            <textarea
              value={backupDescription}
              onChange={(e) => setBackupDescription(e.target.value)}
              rows={3}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              placeholder="Optional description"
            />
          </div>
          <button
            onClick={handleCreateBackup}
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg text-sm sm:text-base font-semibold cursor-pointer hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
          >
            Create Backup
          </button>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4">
        <h3 className="text-white text-lg sm:text-xl font-bold">Backup History</h3>
        {backups.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No backups found. Create your first backup above.</p>
          </div>
        ) : (
          backups.map(backup => (
            <div key={backup.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
                <div className="flex-1">
                  <h4 className="text-white text-base sm:text-lg font-bold mb-1 sm:mb-2">{backup.name}</h4>
                  {backup.description && (
                    <p className="text-white text-sm mb-2">{backup.description}</p>
                  )}
                  <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-white">
                    <span>Created: {new Date(backup.createdAt).toLocaleString()}</span>
                    <span>Size: {formatSize(backup.size)}</span>
                  </div>
                </div>
                <div className="flex gap-2 sm:gap-3">
                  <button
                    onClick={() => handleRestore(backup)}
                    className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                  >
                    Restore
                  </button>
                  <button
                    onClick={() => handleDelete(backup.id)}
                    className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BackupRestore;
