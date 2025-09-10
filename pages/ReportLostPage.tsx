
import React from 'react';
import ReportForm from '../components/ReportForm';
import { ItemType } from '../types';

const ReportLostPage: React.FC = () => {
  return <ReportForm itemType={ItemType.LOST} />;
};

export default ReportLostPage;
