import React from 'react';
import { Link } from 'react-router-dom';
import { Item, ItemType } from '../types';
import LocationPinIcon from './icons/LocationPinIcon';
import CalendarIcon from './icons/CalendarIcon';
import UserCircleIcon from './icons/UserCircleIcon';

interface ItemCardProps {
  item: Item;
  animationDelay: number;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, animationDelay }) => {
  const statusColor = item.type === ItemType.LOST ? 'border-red-500/50' : 'border-green-500/50';

  return (
    <Link
      to={`/item/${item.id}`}
      style={{ animationDelay: `${animationDelay}ms` }}
      className="block animate-fade-in-up rounded-lg bg-slate-800 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-indigo-500/20"
    >
      <div className={`flex flex-col sm:flex-row gap-4 border-l-4 ${statusColor} -ml-5 pl-5`}>
        {item.imageUrl && (
          <div className="flex-shrink-0">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="h-32 w-full sm:w-32 rounded-md object-cover"
            />
          </div>
        )}
        <div className="flex flex-col flex-grow">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-white pr-2">{item.name}</h3>
            <span
              className={`flex-shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                item.type === ItemType.LOST
                  ? 'bg-red-500/10 text-red-400'
                  : 'bg-green-500/10 text-green-400'
              }`}
            >
              {item.type}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-400 flex-grow line-clamp-2">{item.description}</p>
          <div className="mt-4 pt-3 border-t border-slate-700/50 text-xs text-slate-400 space-y-2">
            <div className="flex items-center gap-2">
              <LocationPinIcon className="w-4 h-4 text-slate-500" />
              <span>{item.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-slate-500" />
              <span>{new Date(item.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <UserCircleIcon className="w-4 h-4 text-slate-500" />
              <span>Reported by {item.contactName}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;
