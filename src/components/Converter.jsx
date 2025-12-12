import React, { useState, useEffect } from 'react';
import { convertText } from '../utils/converter';

const MODES = [
    { id: 'engToTam99', label: 'English to Tamil 99' },
    { id: 'tam99ToEng', label: 'Tamil 99 to English' },
    { id: 'engToBaamini', label: 'English to Baamini' },
    { id: 'baaminiToEng', label: 'Baamini to English' },
];

const Converter = () => {
    const [text, setText] = useState('');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState('engToTam99');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const result = convertText(text, mode);
        setOutput(result);
    }, [text, mode]);

    const handleCopy = () => {
        if (!output) return;
        navigator.clipboard.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleClear = () => {
        setText('');
    };

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Mode Selection - Segmented Control */}
            <div className="glass p-1.5 rounded-2xl flex flex-wrap justify-between gap-2 max-w-3xl mx-auto shadow-sm">
                {MODES.map((m) => (
                    <button
                        key={m.id}
                        onClick={() => setMode(m.id)}
                        className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 relative overflow-hidden ${mode === m.id
                            ? 'bg-white text-indigo-600 shadow-md ring-1 ring-black/5'
                            : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                            }`}
                    >
                        <span className="relative z-10">{m.label}</span>
                        {mode === m.id && (
                            <div className="absolute inset-0 bg-gradient-to-br from-white to-slate-50 opacity-100 -z-0"></div>
                        )}
                    </button>
                ))}
            </div>

            {/* Converter Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-3xl blur opacity-30 group-hover:opacity-75 transition duration-500"></div>
                    <div className="relative glass-card rounded-3xl overflow-hidden flex flex-col h-[500px]">
                        <div className="px-6 py-4 border-b border-slate-100/50 flex justify-between items-center bg-white/40">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Source</span>
                            <button
                                onClick={handleClear}
                                className="text-xs text-red-500 hover:text-red-600 font-medium px-3 py-1.5 bg-red-50/50 hover:bg-red-100 rounded-lg transition-colors flex items-center gap-1"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                Clear
                            </button>
                        </div>
                        <textarea
                            className="flex-1 w-full p-6 resize-none outline-none bg-transparent text-slate-700 placeholder-slate-400/70 text-lg leading-relaxed font-tamil"
                            placeholder="Type or paste your text here..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            spellCheck="false"
                        />
                    </div>
                </div>

                {/* Output Section */}
                <div className="group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-300 to-indigo-300 rounded-3xl blur opacity-30 group-hover:opacity-75 transition duration-500"></div>
                    <div className="relative glass-card rounded-3xl overflow-hidden flex flex-col h-[500px]">
                        <div className="px-6 py-4 border-b border-indigo-100/50 flex justify-between items-center bg-indigo-50/30">
                            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Result</span>
                            <button
                                onClick={handleCopy}
                                disabled={!output}
                                className={`text-xs font-bold px-4 py-1.5 rounded-lg transition-all shadow-sm flex items-center gap-2 ${copied
                                    ? 'bg-green-500 text-white shadow-green-200'
                                    : 'bg-indigo-600 text-white shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0'
                                    }`}
                            >
                                {copied ? (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                                        Copy
                                    </>
                                )}
                            </button>
                        </div>
                        <div className="flex-1 w-full bg-slate-50/30 overflow-y-auto relative">
                            <div className="absolute inset-0 p-6">
                                {output ? (
                                    <p className="text-slate-800 text-lg leading-relaxed font-tamil whitespace-pre-wrap">{output}</p>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-300 select-none pointer-events-none">
                                        <svg className="w-12 h-12 mb-4 opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
                                        <p className="italic text-lg">Translation appears here</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Info Footer */}
            <div className="text-center">
                <p className="text-slate-500 font-medium text-sm bg-white/50 inline-block px-4 py-2 rounded-full backdrop-blur-sm shadow-sm border border-white/40">
                    Mode: <span className="text-indigo-600 font-bold">{MODES.find(m => m.id === mode)?.label}</span>
                </p>
            </div>
        </div>
    );
};

export default Converter;
