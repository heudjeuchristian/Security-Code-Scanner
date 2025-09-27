
import React from 'react';

interface CodeInputProps {
    value: string;
    onChange: (value: string) => void;
}

export const CodeInput: React.FC<CodeInputProps> = ({ value, onChange }) => {
    return (
        <div className="flex flex-col">
            <label htmlFor="codeInput" className="mb-2 text-lg font-semibold text-gray-300">
                Code to Analyze
            </label>
            <textarea
                id="codeInput"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Paste your code here..."
                className="w-full h-[500px] p-4 font-mono text-sm bg-gray-950 text-gray-200 border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                spellCheck="false"
            />
        </div>
    );
};
