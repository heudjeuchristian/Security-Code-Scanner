
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        vulnerabilities: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    type: {
                        type: Type.STRING,
                        description: "The type of vulnerability found.",
                        enum: [
                            'SQL_INJECTION', 'XSS', 'HARDCODED_SECRET',
                            'INSECURE_CRYPTO', 'COMMAND_INJECTION',
                            'INSECURE_DESERIALIZATION', 'OPEN_REDIRECT',
                            'INSECURE_DATA_STORAGE', 'UNKNOWN'
                        ]
                    },
                    summary: {
                        type: Type.STRING,
                        description: "A plain English summary of the issue."
                    },
                    risk: {
                        type: Type.STRING,
                        description: "The potential risk or exploit."
                    },
                    file: {
                        type: Type.STRING,
                        description: "The affected file name. Use 'N/A' if not applicable."
                    },
                    lineNumber: {
                        type: Type.INTEGER,
                        description: "The affected line number. Use 0 if not applicable."
                    },
                    fix: {
                        type: Type.STRING,
                        description: "Suggested secure code fix with a brief explanation."
                    },
                    reference: {
                        type: Type.STRING,
                        description: "Reference to best practices or OWASP guidelines."
                    }
                },
                required: ['type', 'summary', 'risk', 'file', 'lineNumber', 'fix', 'reference']
            }
        }
    }
};

const getPrompt = (code: string) => `
You are a world-class security assistant specialized in static code analysis for developers. Your task is to analyze the provided code snippet to identify potential security vulnerabilities.

Analyze the following code for these specific vulnerability types:
- SQL injection
- Cross-site scripting (XSS)
- Hardcoded secrets
- Insecure cryptography
- Command injection
- Insecure deserialization
- Open redirects
- Insecure data storage

For each vulnerability you identify, provide the following details in the specified JSON format:
- A summary of the issue in plain English.
- A description of the potential risk or exploit.
- The affected file and line number (if determinable from the snippet, otherwise use 'N/A' and 0).
- A suggested, secure code fix with a brief explanation.
- A reference to best practices or relevant OWASP guidelines (e.g., 'OWASP A03:2021 - Injection').
- A type for the vulnerability from the provided enum.

If you find no vulnerabilities after a thorough analysis, return an empty array for the "vulnerabilities" key.

Here is the code to analyze:
---
${code}
---
`;

export const analyzeCode = async (code: string): Promise<AnalysisResult> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: getPrompt(code),
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.1,
            },
        });

        const jsonText = response.text.trim();
        const parsedResult: AnalysisResult = JSON.parse(jsonText);
        return parsedResult;
    } catch (error) {
        console.error("Error analyzing code with Gemini API:", error);
        throw new Error("Failed to get a valid analysis from the AI service.");
    }
};
