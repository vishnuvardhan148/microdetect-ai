import React from 'react';
import { CheckCircle2, AlertCircle, Info, Hash, Percent, Timer, Cpu, Maximize2, Zap, BarChart3, Ruler, Sparkles, LayoutDashboard } from 'lucide-react';

const ResultsSection = ({ results }) => {
  if (!results) {
    return (
      <div className="empty-results animate-fade-in">
        <div className="empty-icon">
          <LayoutDashboard size={48} />
        </div>
        <h3>Analysis Results</h3>
        <p>Upload and analyze an image to see detection results here.</p>
        <style jsx>{`
          .empty-results {
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            color: var(--text-muted);
            border: 2px dashed var(--border-color);
            border-radius: var(--radius);
            padding: 3rem;
            background: rgba(255, 255, 255, 0.5);
          }
          .empty-icon {
            margin-bottom: 1.5rem;
            color: var(--border-color);
          }
          h3 {
            margin-bottom: 0.5rem;
            color: var(--text-muted);
          }
        `}</style>
      </div>
    );
  }

  const {
    detected,
    particleCount,
    confidence,
    processingTime,
    modelUsed,
    status,
    riskLevel,
    density,
    largestParticle,
    avgConfidence,
    summary,
    processedImage,
    particles
  } = results;

  return (
    <div className="results-container animate-fade-in">
      {/* Core Results Card */}
      <div className="card results-card">
        <div className="card-header">
          <div className="header-title">
            <LayoutDashboard size={20} color="var(--primary)" />
            <h3>Detection Results</h3>
          </div>
          <span className={`badge ${status === 'Success' ? 'badge-success' : 'badge-info'}`}>
            {status}
          </span>
        </div>

        <div className="results-grid">
          <div className="result-item">
            <div className="result-icon-bg" style={{ background: detected ? '#fee2e2' : '#dcfce7' }}>
              {detected ? <AlertCircle size={20} color="#991b1b" /> : <CheckCircle2 size={20} color="#166534" />}
            </div>
            <div className="result-data">
              <p className="label">Microplastic Detected</p>
              <p className="value">{detected ? 'Yes' : 'No'}</p>
            </div>
          </div>

          <div className="result-item">
            <div className="result-icon-bg" style={{ background: '#e0f2fe' }}>
              <Hash size={20} color="#0369a1" />
            </div>
            <div className="result-data">
              <p className="label">Total Particles</p>
              <p className="value">{particleCount}</p>
            </div>
          </div>

          <div className="result-item">
            <div className="result-icon-bg" style={{ background: '#f0fdf4' }}>
              <Percent size={20} color="#16a34a" />
            </div>
            <div className="result-data">
              <p className="label">Confidence Score</p>
              <p className="value">{confidence}%</p>
            </div>
          </div>

          <div className="result-item">
            <div className="result-icon-bg" style={{ background: '#fff7ed' }}>
              <Timer size={20} color="#c2410c" />
            </div>
            <div className="result-data">
              <p className="label">Processing Time</p>
              <p className="value">{processingTime} ms</p>
            </div>
          </div>
        </div>

        <div className="model-info">
          <Cpu size={16} />
          <span>Model Used: <strong>{modelUsed}</strong></span>
        </div>
      </div>

      {/* Visual Output Card */}
      <div className="card visual-card" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <div className="header-title">
            <Sparkles size={20} color="var(--primary)" />
            <h3>Visual Output</h3>
          </div>
          <button className="btn-icon">
            <Maximize2 size={18} />
          </button>
        </div>
        <div className="image-container">
          <img src={processedImage} alt="Detected Particles" />
          <div className="overlay-badge">Processed with AI</div>
        </div>
      </div>

      {/* Smart Insights Card */}
      <div className="card insights-card" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <div className="header-title">
            <Zap size={20} color="var(--primary)" />
            <h3>Smart Insights</h3>
          </div>
        </div>
        
        <div className="insights-grid">
          <div className="insight-stat">
            <BarChart3 size={18} className="insight-icon" />
            <div>
              <p className="label">Risk Level</p>
              <p className="value-sm" style={{ color: riskLevel === 'High' ? '#ef4444' : riskLevel === 'Medium' ? '#f59e0b' : '#10b981' }}>{riskLevel}</p>
            </div>
          </div>
          <div className="insight-stat">
            <Info size={18} className="insight-icon" />
            <div>
              <p className="label">Density</p>
              <p className="value-sm">{density} pts/cm²</p>
            </div>
          </div>
          <div className="insight-stat">
            <Ruler size={18} className="insight-icon" />
            <div>
              <p className="label">Largest Particle</p>
              <p className="value-sm">{largestParticle} µm</p>
            </div>
          </div>
          <div className="insight-stat">
            <Sparkles size={18} className="insight-icon" />
            <div>
              <p className="label">Avg. Confidence</p>
              <p className="value-sm">{avgConfidence}%</p>
            </div>
          </div>
        </div>

        <div className="summary-box">
          <p className="summary-text">{summary}</p>
        </div>
      </div>

      {/* Detailed Particle Analysis Card */}
      {particles && particles.length > 0 && (
        <div className="card detailed-analysis animate-fade-in" style={{ marginTop: '1.5rem' }}>
          <div className="card-header">
            <div className="header-title">
              <LayoutDashboard size={20} color="var(--primary)" />
              <h3>Detailed Particle Analysis</h3>
            </div>
            <span className="badge badge-info">{particles.length} Particles</span>
          </div>
          <div className="particle-list-container">
            <table className="particle-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Confidence Score</th>
                  <th>Detection Coordinates</th>
                </tr>
              </thead>
              <tbody>
                {particles.map((p) => (
                  <tr key={p.id}>
                    <td className="particle-id">Particle #{p.id}</td>
                    <td>
                      <div className="confidence-pill" style={{ 
                        background: p.confidence > 85 ? '#dcfce7' : p.confidence > 65 ? '#fef9c3' : '#fee2e2',
                        color: p.confidence > 85 ? '#166534' : p.confidence > 65 ? '#854d0e' : '#991b1b'
                      }}>
                        {p.confidence}%
                      </div>
                    </td>
                    <td className="bbox-text">
                      X: {Math.round(p.bbox[0])}, Y: {Math.round(p.bbox[1])}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <style jsx>{`
        .results-container {
          display: flex;
          flex-direction: column;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .results-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .result-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: var(--bg-main);
          border-radius: var(--radius);
          border: 1px solid var(--border-color);
        }

        .result-icon-bg {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .result-data .label {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.1rem;
          font-weight: 500;
        }

        .result-data .value {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .model-info {
          margin-top: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .image-container {
          width: 100%;
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          background: #000;
          border: 1px solid var(--border-color);
        }

        .image-container img {
          width: 100%;
          display: block;
          max-height: 400px;
          object-fit: contain;
        }

        .overlay-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(13, 148, 136, 0.9);
          color: white;
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 600;
          backdrop-filter: blur(4px);
        }

        .insights-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .insight-stat {
          display: flex;
          gap: 0.75rem;
        }

        .insight-icon {
          color: var(--primary);
          flex-shrink: 0;
        }

        .value-sm {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-main);
        }

        .summary-box {
          background: #f0fdfa;
          padding: 1rem;
          border-radius: 8px;
          border-left: 4px solid var(--primary);
        }

        .summary-text {
          font-size: 0.9rem;
          color: var(--primary-dark);
          line-height: 1.6;
        }

        .particle-list-container {
          max-height: 300px;
          overflow-y: auto;
          margin: 0 -1.5rem;
          padding: 0 1.5rem;
        }

        .particle-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .particle-table th {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--text-muted);
          padding: 0.75rem 1rem;
          border-bottom: 2px solid var(--border-color);
          font-weight: 600;
        }

        .particle-table td {
          padding: 1rem;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.9rem;
        }

        .particle-id {
          font-weight: 600;
          color: var(--text-main);
        }

        .confidence-pill {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .bbox-text {
          font-family: monospace;
          color: var(--text-muted);
          font-size: 0.8rem;
        }

        .particle-list-container::-webkit-scrollbar {
          width: 6px;
        }

        .particle-list-container::-webkit-scrollbar-track {
          background: transparent;
        }

        .particle-list-container::-webkit-scrollbar-thumb {
          background: var(--border-color);
          border-radius: 3px;
        }

        @media (max-width: 640px) {
          .results-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ResultsSection;
