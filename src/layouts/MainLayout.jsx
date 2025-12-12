import React from 'react';
import Header from '../components/Header';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#F8FAFC] relative overflow-hidden font-sans text-slate-900">
            {/* Vivid Background Decoration */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] bg-purple-200/40 rounded-full blur-[100px] mix-blend-multiply animate-blob"></div>
                <div className="absolute top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-indigo-200/40 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-[20%] left-[20%] w-[70vw] h-[70vw] bg-blue-200/40 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-4000"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col">
                <Header />
                <main className="flex-1 pt-32 pb-12 w-full max-w-5xl mx-auto">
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
