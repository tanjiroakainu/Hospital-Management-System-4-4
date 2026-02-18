import { Notification } from '../types';

export const saveNotification = (notification: Notification): void => {
  const notifications = getNotifications();
  notifications.push(notification);
  // Keep only last 500 notifications per user
  const userNotifications = notifications.filter(n => n.userId === notification.userId);
  if (userNotifications.length > 500) {
    const recent = userNotifications.slice(-500);
    const otherNotifications = notifications.filter(n => n.userId !== notification.userId);
    localStorage.setItem('notifications', JSON.stringify([...otherNotifications, ...recent]));
  } else {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }
};

export const getNotifications = (): Notification[] => {
  return JSON.parse(localStorage.getItem('notifications') || '[]');
};

export const getNotificationsByUserId = (userId: string): Notification[] => {
  const notifications = getNotifications();
  return notifications.filter(n => n.userId === userId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

export const getUnreadNotificationsByUserId = (userId: string): Notification[] => {
  const notifications = getNotificationsByUserId(userId);
  return notifications.filter(n => !n.isRead);
};

export const markNotificationAsRead = (id: string): void => {
  const notifications = getNotifications();
  const notification = notifications.find(n => n.id === id);
  if (notification) {
    notification.isRead = true;
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }
};

export const markAllNotificationsAsRead = (userId: string): void => {
  const notifications = getNotifications();
  notifications.forEach(n => {
    if (n.userId === userId && !n.isRead) {
      n.isRead = true;
    }
  });
  localStorage.setItem('notifications', JSON.stringify(notifications));
};

export const deleteNotification = (id: string): void => {
  const notifications = getNotifications();
  const filtered = notifications.filter(n => n.id !== id);
  localStorage.setItem('notifications', JSON.stringify(filtered));
};
