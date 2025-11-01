'use client'

import { useState } from 'react'

interface QuoteResponse {
  theme: string
  quote: string
}

export default function Home() {
  const [theme, setTheme] = useState('')
  const [quote, setQuote] = useState<QuoteResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!theme.trim()) {
      setError('Please enter a theme')
      return
    }

    setLoading(true)
    setError('')
    setQuote(null)

    try {
      const response = await fetch('http://localhost:8000/api/generate-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ theme: theme.trim() }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to generate quote')
      }

      const data: QuoteResponse = await response.json()
      setQuote(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container">
      <div className="card">
        <h1>✨ AI Quote Generator</h1>
        <p className="subtitle">Enter a theme to generate motivational quotes</p>

        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <label htmlFor="theme">Theme</label>
            <input
              id="theme"
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g., resilience, success, courage"
              disabled={loading}
            />
          </div>

          <button type="submit" disabled={loading} className="button">
            {loading ? 'Generating...' : 'Generate Quote'}
          </button>
        </form>

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {quote && (
          <div className="quote-container">
            <div className="request-section">
              <h3>Request</h3>
              <div className="request-box">
                <strong>Theme:</strong> {quote.theme}
              </div>
            </div>

            <div className="response-section">
              <h3>Response</h3>
              <div className="quote-box">
                <p>"{quote.quote}"</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .container {
          width: 100%;
          max-width: 600px;
        }

        .card {
          background: white;
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        h1 {
          font-size: 2.5rem;
          color: #333;
          margin-bottom: 8px;
          text-align: center;
        }

        .subtitle {
          color: #666;
          text-align: center;
          margin-bottom: 32px;
          font-size: 1rem;
        }

        .form {
          margin-bottom: 24px;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .input-group label {
          display: block;
          margin-bottom: 8px;
          color: #333;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .input-group input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.2s;
        }

        .input-group input:focus {
          outline: none;
          border-color: #667eea;
        }

        .input-group input:disabled {
          background-color: #f5f5f5;
          cursor: not-allowed;
        }

        .button {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .error {
          background-color: #fee;
          border: 1px solid #fcc;
          color: #c33;
          padding: 12px;
          border-radius: 8px;
          margin-top: 16px;
        }

        .quote-container {
          margin-top: 32px;
        }

        .quote-container h3 {
          color: #333;
          margin-bottom: 12px;
          font-size: 1.2rem;
        }

        .request-section {
          margin-bottom: 24px;
        }

        .request-box {
          background-color: #f8f9fa;
          padding: 16px;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }

        .request-box strong {
          color: #667eea;
          margin-right: 8px;
        }

        .response-section {
        }

        .quote-box {
          background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
          padding: 24px;
          border-radius: 8px;
          border-left: 4px solid #764ba2;
        }

        .quote-box p {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #333;
          font-style: italic;
        }
      `}</style>
    </main>
  )
}

