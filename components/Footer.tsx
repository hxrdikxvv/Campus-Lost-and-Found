import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} University Campus Services. All rights reserved.</p>
        <p className="mt-2 text-xs text-slate-500">
          Contact Security: (123) 456-7890 | 123 University Drive, Campus Town
        </p>
      </div>
    </footer>
  );
};

export default Footer;