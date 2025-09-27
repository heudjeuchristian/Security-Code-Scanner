
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CodeInput } from './components/CodeInput';
import { AnalysisReport } from './components/AnalysisReport';
import { Loader } from './components/Loader';
import { analyzeCode } from './services/geminiService';
import type { Vulnerability } from './types';
import { UploadIcon } from './components/icons';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisPerformed, setAnalysisPerformed] = useState<boolean>(false);

  const handleAnalyze = useCallback(async (codeOverride?: string) => {
    const codeToAnalyze = typeof codeOverride === 'string' ? codeOverride : code;
    if (!codeToAnalyze.trim()) {
      setError('Please enter some code to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setVulnerabilities(null);
    setAnalysisPerformed(true);

    try {
      const result = await analyzeCode(codeToAnalyze);
      setVulnerabilities(result.vulnerabilities);
    } catch (err) {
      console.error(err);
      setError('An error occurred during analysis. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [code]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const fileContent = await file.text();
      setCode(fileContent);
      await handleAnalyze(fileContent);
    } catch (e) {
      console.error("Error reading file:", e);
      setError("Could not read the selected file. Please ensure it's a valid text file.");
    } finally {
      // Reset input value to allow re-uploading the same file
      event.target.value = '';
    }
  };
  
  const exampleCode = `
import express from 'express';
import { connection } from './database';

const app = express();
app.use(express.json());

const API_KEY = 'ak-123-abc-456-xyz-789'; // Dev key

app.get('/users', (req, res) => {
    const userId = req.query.id;
    const query = \`SELECT * FROM users WHERE id = '\${userId}'\`;

    connection.query(query, (err, results) => {
        if (err) {
            res.status(500).send('Error');
        } else {
            res.send(results);
        }
    });
});

app.get('/redirect', (req, res) => {
  const target = req.query.url;
  // This is a test redirect
  res.redirect(target); 
});

app.listen(3000, () => console.log('Server running'));
  `;

  const handleUseExample = () => {
    setCode(exampleCode);
  };


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8">
        <Header />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col">
            <CodeInput value={code} onChange={setCode} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <button
                onClick={() => handleAnalyze()}
                disabled={isLoading}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {isLoading ? 'Analyzing...' : 'Analyze Code'}
              </button>

              <label
                htmlFor="file-upload"
                aria-disabled={isLoading}
                className={`flex items-center justify-center gap-2 bg-gray-700 text-gray-200 font-semibold py-3 px-4 rounded-lg transition-colors duration-300 ${isLoading ? 'cursor-not-allowed bg-gray-800 text-gray-500' : 'hover:bg-gray-600 cursor-pointer'}`}
              >
                <UploadIcon className="w-5 h-5" />
                Upload File
              </label>
              <input
                type="file"
                id="file-upload"
                className="hidden"
                onChange={handleFileChange}
                accept=".js,.jsx,.ts,.tsx,.py,.java,.go,.rb,.php,.c,.cpp,.h,.hpp,.html,.css,.json"
                disabled={isLoading}
              />

              <button
                onClick={handleUseExample}
                disabled={isLoading}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed text-gray-300 font-semibold py-3 px-4 rounded-lg transition-colors duration-300"
              >
                Load Example
              </button>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl shadow-2xl p-6 min-h-[500px]">
            <h2 className="text-2xl font-bold text-gray-100 mb-4 border-b-2 border-gray-700 pb-2">Analysis Report</h2>
            {isLoading && <Loader />}
            {error && <div className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
            
            {!isLoading && !error && analysisPerformed && (
              <AnalysisReport vulnerabilities={vulnerabilities} />
            )}

            {!isLoading && !analysisPerformed && (
                <div className="text-center text-gray-500 pt-20">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    <p className="mt-4 text-lg">Your security report will appear here.</p>
                    <p>Paste your code, or upload a file, to begin.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
