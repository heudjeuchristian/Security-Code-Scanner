
import React from 'react';
import type { Vulnerability } from '../types';
import { VulnerabilityCard } from './VulnerabilityCard';
import { CheckCircleIcon } from './icons';

interface AnalysisReportProps {
    vulnerabilities: Vulnerability[] | null;
}

export const AnalysisReport: React.FC<AnalysisReportProps> = ({ vulnerabilities }) => {
    if (!vulnerabilities || vulnerabilities.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center text-gray-400 p-8">
                <CheckCircleIcon className="w-20 h-20 text-green-500" />
                <h3 className="mt-4 text-2xl font-bold text-gray-200">No Vulnerabilities Detected</h3>
                <p className="mt-2">
                    Our analysis did not find any obvious vulnerabilities in the provided code snippet.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {vulnerabilities.map((vuln, index) => (
                <VulnerabilityCard key={index} vulnerability={vuln} />
            ))}
        </div>
    );
};
