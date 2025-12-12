import React from 'react';
import { RiTranslateAi } from "react-icons/ri";

const Header = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-200"></div>
                            <div className="relative w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 font-bold text-xl shadow-sm">
                                <RiTranslateAi />
                            </div>
                        </div>
                        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-indigo-600 tracking-tight">
                            TamilKey Pro
                        </h1>
                    </div>
                    {/* <nav>
                        <a href="#" className="relative px-4 py-2 text-slate-600 hover:text-indigo-600 font-medium transition-colors group">
                            <span>About</span>
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
                        </a>
                    </nav> */}
                </div>
            </div>
        </header>
    );
};

export default Header;
