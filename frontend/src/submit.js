// submit.js

import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const response = await fetch('http://localhost:8002/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setResult(data);
      setModalOpen(true);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to submit pipeline.');
      setModalOpen(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-btn-container">
        <button 
          onClick={handleSubmit} 
          disabled={loading || nodes.length === 0} 
          className="submit-flow-btn"
        >
          {loading ? 'Analyzing Pipeline...' : 'Submit Pipeline'}
        </button>
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Pipeline Analysis</h3>
              <button className="base-node-delete-btn" onClick={() => setModalOpen(false)}>&times;</button>
            </div>
            
            <div className="modal-body">
              {error ? (
                <div className="modal-badge-container">
                  <div className="modal-badge badge-error">
                    ❌ Connection Error
                  </div>
                </div>
              ) : result ? (
                <div className="modal-badge-container">
                  {result.is_dag ? (
                    <div className="modal-badge badge-success">
                      ✓ Directed Acyclic Graph (DAG)
                    </div>
                  ) : (
                    <div className="modal-badge badge-error">
                      ⚠️ Cycle Detected (Not a DAG)
                    </div>
                  )}
                </div>
              ) : null}

              {error ? (
                <p className="modal-description" style={{ color: '#ef4444' }}>
                  {error}
                </p>
              ) : result ? (
                <>
                  <div className="modal-metric-row">
                    <div className="modal-metric-card">
                      <span className="metric-value">{result.num_nodes}</span>
                      <span className="metric-label">Nodes</span>
                    </div>
                    <div className="modal-metric-card">
                      <span className="metric-value">{result.num_edges}</span>
                      <span className="metric-label">Edges</span>
                    </div>
                  </div>
                  <p className="modal-description">
                    {result.is_dag 
                      ? 'The nodes and connections form a valid execution flow with no cyclic loops.' 
                      : 'The connections contain a cyclic loop. Flows must be acyclic (DAG) to execute correctly.'
                    }
                  </p>
                </>
              ) : null}
            </div>

            <div className="modal-footer">
              <button className="modal-close-btn" onClick={() => setModalOpen(false)}>
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
