import React from 'react';
import Header from '../components/Header';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black relative overflow-hidden font-sans text-slate-50">
            {/* Dark Theme Background Decoration */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] bg-purple-900/30 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
                <div className="absolute top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-blue-900/25 rounded-full blur-[120px] mix-blend-screen animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-[20%] left-[20%] w-[70vw] h-[70vw] bg-cyan-900/20 rounded-full blur-[120px] mix-blend-screen animate-blob animation-delay-4000"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 brightness-100 contrast-150 mix-blend-overlay"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col">
                <Header />
                <main className="flex-1 pt-32 pb-12 w-full max-w-5xl mx-auto">
                    {children}
                </main>
                <footer className="py-6 text-center text-slate-500 text-sm border-t">
                    &copy; {new Date().getFullYear()} TamilType Converter. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default MainLayout;
