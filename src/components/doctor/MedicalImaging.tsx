import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MedicalImage } from '../../types';
import { getMedicalImagesByDoctorId, saveMedicalImage, deleteMedicalImage } from '../../utils/medicalImageStorage';
import { getUserById } from '../../utils/storage';
import { Patient } from '../../types';

const MedicalImaging: React.FC = () => {
  const { currentUser } = useAuth();
  const [images, setImages] = useState<MedicalImage[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    imageType: 'x-ray' as MedicalImage['imageType'],
    title: '',
    description: '',
    fileUrl: '',
    notes: '',
  });

  useEffect(() => {
    if (currentUser) {
      loadImages();
    }
  }, [currentUser]);

  const loadImages = () => {
    if (currentUser) {
      const doctorImages = getMedicalImagesByDoctorId(currentUser.id);
      setImages(doctorImages.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.patientId || !formData.fileUrl) return;

    const image: MedicalImage = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      doctorId: currentUser.id,
      imageType: formData.imageType,
      title: formData.title,
      description: formData.description,
      uploadDate: new Date().toISOString(),
      fileUrl: formData.fileUrl,
      fileSize: 0, // Would be calculated from actual file
      notes: formData.notes,
    };

    saveMedicalImage(image);
    setShowAddForm(false);
    setFormData({ patientId: '', imageType: 'x-ray', title: '', description: '', fileUrl: '', notes: '' });
    loadImages();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this image record?')) {
      deleteMedicalImage(id);
      loadImages();
    }
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getImageTypeIcon = (type: MedicalImage['imageType']) => {
    switch (type) {
      case 'x-ray': return '📷';
      case 'ct-scan': return '🔬';
      case 'mri': return '🧲';
      case 'ultrasound': return '📡';
      default: return '🖼️';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Medical Imaging</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Image Record'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Add Medical Image Record</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Patient ID</label>
                <input
                  type="text"
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  required
                  placeholder="Patient ID"
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Image Type</label>
                <select
                  name="imageType"
                  value={formData.imageType}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                >
                  <option value="x-ray">X-Ray</option>
                  <option value="ct-scan">CT Scan</option>
                  <option value="mri">MRI</option>
                  <option value="ultrasound">Ultrasound</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-white mb-2">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">File URL</label>
              <input
                type="url"
                name="fileUrl"
                value={formData.fileUrl}
                onChange={handleChange}
                required
                placeholder="https://example.com/image.jpg"
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Add Image Record
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.length === 0 ? (
          <div className="col-span-full glass-diamond p-8 text-center text-white rounded-xl">
            No medical images found
          </div>
        ) : (
          images.map((image) => (
            <div
              key={image.id}
              className="glass-diamond p-4 rounded-xl border border-red-500/20"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{getImageTypeIcon(image.imageType)}</span>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-white">{image.title}</h3>
                  <p className="text-sm text-white">{getPatientName(image.patientId)}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white mb-2 capitalize">{image.imageType.replace('-', ' ')}</p>
              {image.description && (
                <p className="text-sm text-white mb-2">{image.description}</p>
              )}
              <div className="flex items-center gap-2 mt-3">
                <a
                  href={image.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline text-sm"
                >
                  View Image
                </a>
                <button
                  onClick={() => handleDelete(image.id)}
                  className="ml-auto px-3 py-1 bg-red-500/20 text-white border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MedicalImaging;
