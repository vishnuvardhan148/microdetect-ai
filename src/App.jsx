import React, { useState } from 'react'
import UploadSection from './components/UploadSection'
import ResultsSection from './components/ResultsSection'
import { Microscope, Github, HelpCircle, ShieldCheck } from 'lucide-react'

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState(null)

  const handleAnalyze = async (image) => {
    setIsAnalyzing(true)
    setResults(null)

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Please check if the backend server is running.');
      }

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error during analysis:', error);
      alert(error.message);
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="site-header">
        <div className="container header-content">
          <div className="logo">
            <div className="logo-icon">
              <Microscope size={28} />
            </div>
            <h1>MicroDetect <span className="text-primary">AI</span></h1>
          </div>
          <nav className="header-nav">
            <a href="#" className="nav-link">Dashboard</a>
            <a href="#" className="nav-link">Documentation</a>
            <button className="btn btn-primary btn-sm">
              <ShieldCheck size={18} />
              Verified Model
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-text">
            <h2>Microplastic Detection Platform</h2>
            <p>Advanced AI-powered microscopic image analysis for instant detection and quantification of microplastics.</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container main-layout">
        <div className="left-column">
          <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          
          <div className="card info-card animate-fade-in" style={{ marginTop: '1.5rem', background: 'linear-gradient(135deg, #0d9488, #0ea5e9)', color: 'white', border: 'none' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <HelpCircle size={24} />
              <div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>How it works?</h4>
                <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Our YOLOv8n model processes microscopic imagery to identify, classify, and measure plastic fragments in real-time. Use high-resolution dark-field microscopy for best results.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="right-column">
          <ResultsSection results={results} />
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>© 2026 MicroDetect AI System. All rights reserved.</p>
            <div className="footer-links">
              <a href="#"><Github size={18} /></a>
              <a href="#">Privacy Policy</a>
              <a href="#">Contact Support</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
