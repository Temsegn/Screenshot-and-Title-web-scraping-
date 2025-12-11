'use client';

import { useState } from 'react';

export default function Home() {
    const [url, setUrl] = useState('https://example.com');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);

        try {
            console.log('Sending request to scrape:', url);

            const response = await fetch('/api/scrape', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ url }),
            });

            const data = await response.json();
            console.log('Response:', data);

            if (!response.ok) {
                throw new Error(data.error || data.details || `HTTP ${response.status}`);
            }

            setResult(data);
        } catch (err: any) {
            console.error('Error in handleSubmit:', err);
            setError(err.message || 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1>Web Scraper Test</h1>
            <p>Test the scraping API with any website URL</p>

            <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="url" style={{ display: 'block', marginBottom: '5px' }}>
                        Website URL:
                    </label>
                    <input
                        type="url"
                        id="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '8px',
                            fontSize: '16px',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                        }}
                        placeholder="https://example.com"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: '10px 20px',
                        background: loading ? '#999' : '#0070f3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '16px',
                        cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {loading ? 'Scraping...' : 'Scrape Website'}
                </button>
            </form>

            {error && (
                <div style={{
                    background: '#ffebee',
                    color: '#c62828',
                    padding: '15px',
                    borderRadius: '4px',
                    marginBottom: '15px',
                    border: '1px solid #ffcdd2'
                }}>
                    <h3 style={{ marginTop: 0 }}>Error:</h3>
                    <p>{error}</p>
                    <p style={{ fontSize: '14px', marginTop: '10px' }}>
                        Try: <code>https://example.com</code> or <code>https://google.com</code>
                    </p>
                </div>
            )}

            {result && (
                <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: '#f5f5f5',
                    borderRadius: '4px'
                }}>
                    <h2 style={{ marginTop: 0 }}>Results:</h2>
                    <p className='text-lg font-bold text-black'><strong>Title:</strong> {result.title}</p>
                    <p><strong>URL:</strong> <a href={result.url} target="_blank" rel="noopener noreferrer">{result.url}</a></p>
                    {result.screenshot && (
                        <div style={{ marginTop: '15px' }}>
                            <h3>Screenshot:</h3>
                            <img
                                src={result.screenshot}
                                alt={`Screenshot of ${result.url}`}
                                style={{
                                    maxWidth: '100%',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px'
                                }}
                            />
                        </div>
                    )}
                </div>
            )}

            <div style={{
                marginTop: '30px',
                fontSize: '14px',
                color: '#666',
                padding: '15px',
                background: '#f9f9f9',
                borderRadius: '4px'
            }}>
                <h3>Debug Information:</h3>
                <ul>
                    <li>Make sure Puppeteer is installed: <code>npm list puppeteer</code></li>
                    <li>Clear cache if needed: <code>rm -rf .next node_modules/.cache</code></li>
                    <li>Restart dev server: <code>npm run dev</code></li>
                    <li>Test simple URLs first</li>
                </ul>

                <h4>Test URLs:</h4>
                <ul>
                    <li><button onClick={() => setUrl('https://example.com')} style={linkButtonStyle}>example.com</button></li>
                    <li><button onClick={() => setUrl('https://google.com')} style={linkButtonStyle}>google.com</button></li>
                    <li><button onClick={() => setUrl('https://github.com')} style={linkButtonStyle}>github.com</button></li>
                </ul>
            </div>
        </div>
    );
}

const linkButtonStyle = {
    background: 'none',
    border: 'none',
    color: '#0070f3',
    textDecoration: 'underline',
    cursor: 'pointer',
    padding: '0',
    fontSize: '14px'
};