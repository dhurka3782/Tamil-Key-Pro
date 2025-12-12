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
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Mode Selection */}
            <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 flex flex-wrap gap-2 justify-center sm:justify-start">
                {MODES.map((m) => (
                    <button
                        key={m.id}
                        onClick={() => setMode(m.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${mode === m.id
                                ? 'bg-indigo-600 text-white shadow-md'
                                : 'bg-transparent text-slate-600 hover:bg-slate-50'
                            }`}
                    >
                        {m.label}
                    </button>
                ))}
            </div>

            {/* Converter Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Input */}
                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden flex flex-col h-96 transition-all hover:shadow-xl focus-within:ring-2 focus-within:ring-indigo-100">
                    <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Source Text</span>
                        <button
                            onClick={handleClear}
                            className="text-xs text-red-500 hover:text-red-600 font-medium px-2 py-1 bg-red-50 hover:bg-red-100 rounded transition-colors"
                        >
                            Clear
                        </button>
                    </div>
                    <textarea
                        className="flex-1 w-full p-4 resize-none outline-none text-slate-700 placeholder-slate-300 text-lg leading-relaxed font-tamil"
                        placeholder="Type here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        spellCheck="false"
                    />
                </div>

                {/* Output */}
                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden flex flex-col h-96 transition-all hover:shadow-xl">
                    <div className="bg-indigo-50 px-4 py-3 border-b border-indigo-100 flex justify-between items-center">
                        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Converted Result</span>
                        <button
                            onClick={handleCopy}
                            disabled={!output}
                            className={`text-xs font-medium px-3 py-1 rounded transition-colors flex items-center space-x-1 ${copied
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed'
                                }`}
                        >
                            <span>{copied ? 'Copied!' : 'Copy Result'}</span>
                        </button>
                    </div>
                    <div className="flex-1 w-full p-4 bg-slate-50 overflow-y-auto">
                        {output ? (
                            <p className="text-slate-800 text-lg leading-relaxed font-tamil whitespace-pre-wrap">{output}</p>
                        ) : (
                            <p className="text-slate-300 italic text-lg select-none">Result will appear here...</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Info / Usage Hint */}
            <div className="text-center text-slate-400 text-sm mt-8">
                <p>Start typing to see instant results. Support for single characters and sentences.</p>
                <p className="text-xs mt-1 opacity-75">Layout: {mode.includes('Tam99') ? 'Tamil 99' : 'Baamini'}</p>
            </div>
        </div>
    );
};

export default Converter;
