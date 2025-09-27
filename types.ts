
export enum VulnerabilityType {
    SQL_INJECTION = 'SQL_INJECTION',
    XSS = 'XSS',
    HARDCODED_SECRET = 'HARDCODED_SECRET',
    INSECURE_CRYPTO = 'INSECURE_CRYPTO',
    COMMAND_INJECTION = 'COMMAND_INJECTION',
    INSECURE_DESERIALIZATION = 'INSECURE_DESERIALIZATION',
    OPEN_REDIRECT = 'OPEN_REDIRECT',
    INSECURE_DATA_STORAGE = 'INSECURE_DATA_STORAGE',
    UNKNOWN = 'UNKNOWN',
}

export interface Vulnerability {
    type: VulnerabilityType;
    summary: string;
    risk: string;
    file: string;
    lineNumber: number;
    fix: string;
    reference: string;
}

export interface AnalysisResult {
    vulnerabilities: Vulnerability[];
}
