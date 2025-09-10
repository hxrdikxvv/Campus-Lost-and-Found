import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useItems } from '../hooks/useItems';
import { ItemType } from '../types';
import LocationPinIcon from '../components/icons/LocationPinIcon';
import CalendarIcon from '../components/icons/CalendarIcon';
import UserCircleIcon from '../components/icons/UserCircleIcon';
import ArrowLeftIcon from '../components/icons/ArrowLeftIcon';
import EmptyBoxIcon from '../components/icons/EmptyBoxIcon';

const ItemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { items } = useItems();
  const item = items.find((i) => i.id === id);

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full flex-grow py-20">
        <EmptyBoxIcon className="w-24 h-24 text-slate-600 mb-4" />
        <h2 className="text-2xl font-bold text-slate-300">Item Not Found</h2>
        <p className="text-slate-400 mt-2">The item you are looking for does not exist or has been removed.</p>
        <Link
          to="/browse"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Browse
        </Link>
      </div>
    );
  }

  const statusColor = item.type === ItemType.LOST ? 'text-red-400' : 'text-green-400';
  const statusBgColor = item.type === ItemType.LOST ? 'bg-red-500/10' : 'bg-green-500/10';

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-4xl">
      <div className="mb-8">
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 text-slate-300 hover:text-indigo-400 transition-colors duration-200 group"
        >
          <ArrowLeftIcon className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>Back to All Items</span>
        </Link>
      </div>

      <div className="bg-slate-800 rounded-lg shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-6 md:p-8 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <span
                className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${statusColor} ${statusBgColor}`}
              >
                {item.type}
              </span>
              <span className="text-sm text-slate-400 font-medium bg-slate-700 px-3 py-1 rounded-full">{item.category}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">{item.name}</h1>
            <p className="text-slate-300 leading-relaxed flex-grow">{item.description}</p>
            
            <div className="mt-8 border-t border-slate-700 pt-6 space-y-4">
              <div className="flex items-center gap-3">
                <CalendarIcon className="w-6 h-6 text-indigo-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-400">{item.type === ItemType.LOST ? 'Date Lost' : 'Date Found'}</p>
                  <p className="font-semibold text-slate-200">{new Date(item.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <LocationPinIcon className="w-6 h-6 text-indigo-400 flex-shrink-0" />
                 <div>
                  <p className="text-sm text-slate-400">{item.type === ItemType.LOST ? 'Last Seen At' : 'Found At'}</p>
                  <p className="font-semibold text-slate-200">{item.location}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 md:p-8 bg-slate-800/50 flex flex-col border-t md:border-t-0 md:border-l border-slate-700/50">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-64 object-cover rounded-lg mb-8 shadow-md"
              />
            ) : (
              <div className="w-full h-64 bg-slate-700 rounded-lg mb-8 flex items-center justify-center shadow-md">
                 <p className="text-slate-500">No Image Provided</p>
              </div>
            )}
            
            <div className="mt-auto border-t border-slate-700 pt-6">
                <h3 className="text-lg font-semibold text-white mb-3">Contact Information</h3>
                <div className="flex items-center gap-3">
                    <UserCircleIcon className="w-6 h-6 text-indigo-400 flex-shrink-0" />
                    <div>
                        <p className="text-sm text-slate-400">Contact Name</p>
                        <p className="font-semibold text-slate-200">{item.contactName}</p>
                    </div>
                </div>
                <div className="mt-4">
                    <p className="text-sm text-slate-400">Contact Details</p>
                    <p className="font-semibold text-slate-200 break-words">{item.contactInfo}</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailPage;
