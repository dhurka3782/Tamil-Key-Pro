import React from 'react';

const Header = () => {
    return (
        <header className="p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg flex items-center justify-center text-white font-bold text-xl">
                    T
                </div>
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 tracking-tight">
                    TamilType
                </h1>
            </div>
            <nav>
                <a href="#" className="text-slate-500 hover:text-indigo-600 font-medium transition-colors text-sm">
                    About
                </a>
            </nav>
        </header>
    );
};

export default Header;
