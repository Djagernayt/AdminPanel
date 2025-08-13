import React from 'react';
import Header from './Header';
import MainComp from './MainComp';

const AdminPanel = () => {
  console.log('Rendering AdminPanel');
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header />
      <MainComp />
    </div>
  );
};

export default AdminPanel;
