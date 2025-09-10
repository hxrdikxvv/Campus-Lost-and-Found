import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useItems } from '../hooks/useItems';
import { ItemType, Category, Item } from '../types';
import Modal from './Modal';
import CheckCircleIcon from './icons/CheckCircleIcon';

interface ReportFormProps {
  itemType: ItemType;
}

const ReportForm: React.FC<ReportFormProps> = ({ itemType }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: Category.OTHER,
    location: '',
    date: new Date().toISOString().split('T')[0],
    contactName: '',
    contactInfo: '',
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { addItem } = useItems();
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newItem: Omit<Item, 'id'> = {
      ...formData,
      type: itemType,
      imageUrl: imagePreview,
    };
    addItem(newItem);
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    navigate('/browse');
  }

  const title = itemType === ItemType.LOST ? 'Report a Lost Item' : 'Report a Found Item';
  const submitButtonText = `Submit ${itemType} Item Report`;

  return (
    <>
      <div className="max-w-2xl mx-auto bg-slate-800 rounded-lg shadow-xl p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-white text-center mb-2">{title}</h1>
        <p className="text-center text-slate-400 mb-8">Please provide as much detail as possible.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form fields here */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300">Item Name / Title</label>
            <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2" placeholder="e.g., Black Jansport Backpack" />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300">Description</label>
            <textarea name="description" id="description" required value={formData.description} onChange={handleChange} rows={4} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2" placeholder="Provide details like brand, color, contents, identifying marks..."></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-slate-300">Category</label>
              <select id="category" name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2">
                {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-slate-300">{itemType === ItemType.LOST ? 'Date Lost' : 'Date Found'}</label>
              <input type="date" name="date" id="date" required value={formData.date} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2" />
            </div>
          </div>
          
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-slate-300">{itemType === ItemType.LOST ? 'Last Seen Location' : 'Location Found'}</label>
            <input type="text" name="location" id="location" required value={formData.location} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2" placeholder="e.g., Library 2nd Floor" />
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-300">Upload Image (Optional)</label>
             <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="mx-auto h-32 w-auto rounded-md" />
                    ) : (
                        <svg className="mx-auto h-12 w-12 text-slate-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                    <div className="flex text-sm text-slate-500 justify-center">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-slate-700 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-slate-800 focus-within:ring-indigo-500 px-2 py-1">
                            <span>Upload a file</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
                </div>
             </div>
          </div>
          
          <div className="border-t border-slate-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-4">Your Contact Information</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="contactName" className="block text-sm font-medium text-slate-300">Your Name</label>
                    <input type="text" name="contactName" id="contactName" required value={formData.contactName} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2" />
                </div>
                 <div>
                    <label htmlFor="contactInfo" className="block text-sm font-medium text-slate-300">Contact Info (Email or Phone)</label>
                    <input type="text" name="contactInfo" id="contactInfo" required value={formData.contactInfo} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2" />
                </div>
            </div>
          </div>

          <div className="pt-5">
            <div className="flex justify-end">
              <button type="submit" className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 transition-colors">
                {submitButtonText}
              </button>
            </div>
          </div>
        </form>
      </div>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Report Submitted!">
        <div className="text-center py-4">
            <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <p className="text-lg text-slate-300">Thank you for your submission.</p>
            <p className="text-sm text-slate-400 mt-2">Your report has been added to the system. You will now be redirected to the browse page.</p>
            <button onClick={handleCloseModal} className="mt-6 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500">
                View All Items
            </button>
        </div>
      </Modal>
    </>
  );
};

export default ReportForm;
