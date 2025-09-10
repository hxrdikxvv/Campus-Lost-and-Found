import React from 'react';
import { Link } from 'react-router-dom';
import ReportLostIcon from '../components/icons/ReportLostIcon';
import ReportFoundIcon from '../components/icons/ReportFoundIcon';
import BrowseIcon from '../components/icons/BrowseIcon';
import { useItems } from '../hooks/useItems';
import ItemCard from '../components/ItemCard';

const HomePage: React.FC = () => {
    const { items } = useItems();
    const recentItems = items.slice(0, 3);

  return (
    <div className="text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
        Welcome to <span className="text-indigo-400">Campus Lost & Found</span>
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
        The central place for all lost and found items on campus. Help reunite owners with their belongings.
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <ActionCard
          to="/report-lost"
          icon={<ReportLostIcon className="w-10 h-10 mb-4 text-red-400" />}
          title="Report a Lost Item"
          description="Misplaced something? File a report with details to help others find it for you."
        />
        <ActionCard
          to="/report-found"
          icon={<ReportFoundIcon className="w-10 h-10 mb-4 text-green-400" />}
          title="Report a Found Item"
          description="Found an item? Report it here to help it find its way back to the owner."
        />
        <ActionCard
          to="/browse"
          icon={<BrowseIcon className="w-10 h-10 mb-4 text-sky-400" />}
          title="Browse All Items"
          description="Look through all recently lost and found items across the campus."
          className="sm:col-span-2 lg:col-span-1"
        />
      </div>

      <div className="mt-20 max-w-5xl mx-auto">
         <h2 className="text-3xl font-bold text-white mb-8">Recently Reported Items</h2>
         {recentItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                {recentItems.map((item, index) => (
                    <ItemCard key={item.id} item={item} animationDelay={index * 100} />
                ))}
            </div>
         ) : (
            <p className="text-slate-500">No items have been reported yet.</p>
         )}
         <div className="mt-10">
            <Link to="/browse" className="inline-block bg-indigo-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-indigo-500 transition-colors shadow-lg">
                View All Items
            </Link>
         </div>
      </div>
    </div>
  );
};

interface ActionCardProps {
  to: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

const ActionCard: React.FC<ActionCardProps> = ({ to, icon, title, description, className = '' }) => (
  <Link
    to={to}
    className={`group block p-6 bg-slate-800 rounded-lg shadow-lg hover:shadow-indigo-500/20 hover:-translate-y-1 transition-all duration-300 ${className}`}
  >
    <div className="flex flex-col items-center">
      {icon}
      <h3 className="text-xl font-bold text-white mt-2">{title}</h3>
      <p className="text-slate-400 mt-2 text-sm">{description}</p>
    </div>
  </Link>
);


export default HomePage;
