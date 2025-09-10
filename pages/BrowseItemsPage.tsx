import React, { useState, useMemo, ChangeEvent } from 'react';
import { useItems } from '../hooks/useItems';
import ItemCard from '../components/ItemCard';
import { Category, ItemType } from '../types';
import MagnifyingGlassIcon from '../components/icons/MagnifyingGlassIcon';
import EmptyBoxIcon from '../components/icons/EmptyBoxIcon';

const BrowseItemsPage: React.FC = () => {
  const { items } = useItems();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<ItemType | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');

  const filteredItems = useMemo(() => {
    return items
      .filter(item => {
        if (filterType === 'all') return true;
        return item.type === filterType;
      })
      .filter(item => {
        if (filterCategory === 'all') return true;
        return item.category === filterCategory;
      })
      .filter(item => {
        const searchLower = searchTerm.toLowerCase();
        return (
          item.name.toLowerCase().includes(searchLower) ||
          item.description.toLowerCase().includes(searchLower) ||
          item.location.toLowerCase().includes(searchLower)
        );
      });
  }, [items, searchTerm, filterType, filterCategory]);
  
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  
  const handleTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFilterType(e.target.value as ItemType | 'all');
  };
  
  const handleCategoryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFilterCategory(e.target.value as Category | 'all');
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-white text-center mb-4">Browse Items</h1>
      <p className="text-slate-400 text-center max-w-2xl mx-auto mb-10">
        Search and filter through all reported lost and found items. Click on an item to see more details.
      </p>

      <div className="sticky top-20 bg-slate-900/80 backdrop-blur-sm z-10 py-4 mb-8 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="relative md:col-span-1">
                <input
                    type="text"
                    placeholder="Search by keyword, location..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 pl-10 pr-4 focus:ring-indigo-500 focus:border-indigo-500 text-white"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
            <div className="grid grid-cols-2 gap-4 md:col-span-2">
                 <select value={filterType} onChange={handleTypeChange} className="w-full bg-slate-800 border-slate-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-white py-2 px-3">
                    <option value="all">All Types (Lost & Found)</option>
                    <option value={ItemType.LOST}>Lost Items</option>
                    <option value={ItemType.FOUND}>Found Items</option>
                </select>
                <select value={filterCategory} onChange={handleCategoryChange} className="w-full bg-slate-800 border-slate-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-white py-2 px-3">
                    <option value="all">All Categories</option>
                    {Object.values(Category).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>
        </div>
      </div>
      
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredItems.map((item, index) => (
            <ItemCard key={item.id} item={item} animationDelay={index * 50} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <EmptyBoxIcon className="w-24 h-24 text-slate-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-300">No Items Found</h2>
          <p className="text-slate-400 mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

export default BrowseItemsPage;
