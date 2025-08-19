import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import NoInternet from 'components/shared/ NoInternet';
import useOnlineStatus from 'hooks/useOnlineStatus';

const Layout = ({ children }) => {
  const isOnline = useOnlineStatus();


  if(!isOnline){
    return <NoInternet />
  }

  return (
  
    <div className="App flex flex-col min-h-screen bg-[#fcf7ef]">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow px-5 lg:px-10 xl:px-20">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Layout;
