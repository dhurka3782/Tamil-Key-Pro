import React from 'react';
import Header from '../components/Header';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-50 to-slate-50 -z-10"></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
            <div className="absolute top-1/2 -left-24 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40 -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col">
                <Header />
                <main className="flex-1 py-8">
                    {children}
                </main>
                <footer className="py-6 text-center text-slate-400 text-sm">
                    &copy; {new Date().getFullYear()} TamilType Converter. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default MainLayout;
