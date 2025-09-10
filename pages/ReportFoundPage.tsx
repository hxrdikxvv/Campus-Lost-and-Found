
import React from 'react';
import ReportForm from '../components/ReportForm';
import { ItemType } from '../types';

const ReportFoundPage: React.FC = () => {
  return <ReportForm itemType={ItemType.FOUND} />;
};

export default ReportFoundPage;
