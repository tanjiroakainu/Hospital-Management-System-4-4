import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Notification } from '../../types';
import { getNotificationsByUserId, markNotificationAsRead, markAllNotificationsAsRead, deleteNotification } from '../../utils/notificationStorage';

const Notifications: React.FC = () => {
  const { currentUser } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    if (currentUser) {
      loadNotifications();
    }
  }, [currentUser, filter]);

  const loadNotifications = () => {
    if (currentUser) {
      let userNotifications = getNotificationsByUserId(currentUser.id);
      
      if (filter === 'unread') {
        userNotifications = userNotifications.filter(n => !n.isRead);
      }
      
      setNotifications(userNotifications);
    }
  };

  const handleMarkAsRead = (id: string) => {
    markNotificationAsRead(id);
    loadNotifications();
  };

  const handleMarkAllAsRead = () => {
    if (currentUser) {
      markAllNotificationsAsRead(currentUser.id);
      loadNotifications();
    }
  };

  const handleDelete = (id: string) => {
    deleteNotification(id);
    loadNotifications();
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return (
          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'warning':
        return (
          <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'error':
        return (
          <svg className="w-5 h-5 text-white0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      case 'reminder':
        return (
          <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-black/30 backdrop-blur-sm border-green-200';
      case 'warning': return 'bg-black/30 backdrop-blur-sm border-yellow-200';
      case 'error': return 'bg-red-50 border-red-200';
      case 'reminder': return 'bg-black/30 backdrop-blur-sm border-blue-200';
      default: return 'bg-black/30 backdrop-blur-sm border-red-500/30';
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Notifications</h2>
        <div className="flex items-center gap-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500"
          >
            <option value="all">All</option>
            <option value="unread">Unread</option>
          </select>
          {filter === 'all' && notifications.some(n => !n.isRead) && (
            <button
              onClick={handleMarkAllAsRead}
              className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Mark All as Read
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {notifications.map(notification => (
          <div
            key={notification.id}
            className={`p-6 rounded-xl shadow-lg border-2 transition-all ${
              notification.isRead ? getNotificationColor(notification.type) : `${getNotificationColor(notification.type)} border-l-4`
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className={`mt-1 ${notification.isRead ? 'opacity-50' : ''}`}>
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className={`text-lg font-bold ${notification.isRead ? 'text-white' : 'text-white'}`}>
                      {notification.title}
                    </h4>
                    {!notification.isRead && (
                      <span className="w-2 h-2 bg-black/30 backdrop-blur-sm rounded-full"></span>
                    )}
                  </div>
                  <p className={`text-white mb-2 ${notification.isRead ? 'opacity-75' : ''}`}>
                    {notification.message}
                  </p>
                  <p className="text-sm text-white">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!notification.isRead && (
                  <button
                    onClick={() => handleMarkAsRead(notification.id)}
                    className="px-3 py-1 text-sm bg-black/30 backdrop-blur-sm text-white rounded hover:bg-green-600 transition-colors"
                  >
                    Mark Read
                  </button>
                )}
                <button
                  onClick={() => handleDelete(notification.id)}
                  className="text-white0 hover:text-red-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
        {notifications.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No notifications found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
