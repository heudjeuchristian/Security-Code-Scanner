import React from 'react';
import { LockIcon } from './icons';

export const Header: React.FC = () => {
    return (
        <header className="text-center">
            <div className="flex justify-center items-center gap-4">
                <LockIcon className="w-12 h-12 text-indigo-400" />
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                    Astra Security Scanner
                </h1>
            </div>
            <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                Paste your code snippet below. Our AI assistant will perform a static analysis to find potential security issues and suggest improvements.
            </p>
        </header>
    );
};