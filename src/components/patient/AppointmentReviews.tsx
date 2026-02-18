import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AppointmentReview } from '../../types';
import { getReviewsByPatientId, saveReview, deleteReview } from '../../utils/reviewStorage';
import { getAppointmentsByPatientId } from '../../utils/appointmentStorage';
import { getUsers } from '../../utils/storage';

const AppointmentReviews: React.FC = () => {
  const { currentUser } = useAuth();
  const [reviews, setReviews] = useState<AppointmentReview[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    appointmentId: '',
    rating: '5',
    comment: '',
    wouldRecommend: true,
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadReviews();
    }
  }, [currentUser]);

  const loadReviews = () => {
    if (currentUser) {
      const patientReviews = getReviewsByPatientId(currentUser.id);
      setReviews(patientReviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const appointment = appointments.find(a => a.id === formData.appointmentId);
    if (!appointment) return;

    const review: AppointmentReview = {
      id: Date.now().toString(),
      appointmentId: formData.appointmentId,
      patientId: currentUser?.id || '',
      doctorId: appointment.doctorId,
      rating: parseInt(formData.rating),
      comment: formData.comment,
      wouldRecommend: formData.wouldRecommend,
      createdAt: new Date().toISOString(),
    };

    saveReview(review);
    loadReviews();
    setShowForm(false);
    setFormData({ appointmentId: '', rating: '5', comment: '', wouldRecommend: true });
    setSuccess('Review submitted successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      deleteReview(id);
      loadReviews();
    }
  };

  const getDoctorName = (doctorId: string) => {
    const users = getUsers();
    return users.find(u => u.id === doctorId)?.name || 'Unknown';
  };

  const appointments = currentUser ? getAppointmentsByPatientId(currentUser.id).filter(a => a.status === 'completed') : [];

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Appointment Reviews</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'Write Review'}
        </button>
      </div>

      {success && (
        <div className="p-3 sm:p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded mb-4 sm:mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showForm && (
        <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">Write Review</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Appointment</label>
              <select name="appointmentId" value={formData.appointmentId} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required>
                <option value="">Select Appointment</option>
                {appointments.map(apt => (
                  <option key={apt.id} value={apt.id}>
                    {new Date(apt.appointmentDate).toLocaleDateString()} - {getDoctorName(apt.doctorId)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Rating</label>
              <select name="rating" value={formData.rating} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Comment</label>
              <textarea name="comment" value={formData.comment} onChange={handleChange} rows={4} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" name="wouldRecommend" checked={formData.wouldRecommend} onChange={handleChange} className="w-4 h-4" />
              <label className="text-sm sm:text-base text-white">Would recommend</label>
            </div>
            <button type="submit" className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
              Submit Review
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 sm:gap-3 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 sm:w-5 sm:h-5 ${i < review.rating ? 'text-yellow-400' : 'text-white'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-white">{getDoctorName(review.doctorId)}</span>
                  {review.wouldRecommend && (
                    <span className="px-2 sm:px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded-full text-xs sm:text-sm font-semibold">Recommended</span>
                  )}
                </div>
                <p className="text-sm sm:text-base text-white mb-2">{review.comment}</p>
                <p className="text-xs sm:text-sm text-white">{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
              <button onClick={() => handleDelete(review.id)} className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white rounded-lg text-xs sm:text-sm hover:bg-red-600 transition-all touch-manipulation">
                Delete
              </button>
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No reviews found. Write your first review above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentReviews;
