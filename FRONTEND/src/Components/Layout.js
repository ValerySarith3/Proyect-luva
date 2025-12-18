import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar/Navbar';
import Footer from './Footer/Footer';
import Announcement from './Announcement/Announcement';

const Layout = () => {
  return (
    <>
      <Announcement />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
