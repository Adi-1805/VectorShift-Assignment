// apiNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import LanguageIcon from '@mui/icons-material/Language';

export const APINode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [method, setMethod] = useState(data?.method || 'POST');
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/data');

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
    updateNodeField(id, 'method', e.target.value);
  };

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
    updateNodeField(id, 'url', e.target.value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-trigger`, label: 'Trigger', style: { top: '25%' } },
    { type: 'target', position: Position.Left, id: `${id}-payload`, label: 'Payload', style: { top: '75%' } },
    { type: 'source', position: Position.Right, id: `${id}-response`, label: 'Response', style: { top: '50%' } }
  ];

  return (
    <BaseNode
      id={id}
      title="API Request"
      icon={<LanguageIcon fontSize="medium" />}
      headerBg="linear-gradient(135deg, #0d9488, #0f766e)"
      handles={handles}
    >
      <div className="node-field">
        <label className="field-label">Method</label>
        <select value={method} onChange={handleMethodChange} className="node-select">
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </div>
      <div className="node-field">
        <label className="field-label">Endpoint URL</label>
        <input
          type="text"
          value={url}
          onChange={handleUrlChange}
          className="node-input"
          placeholder="https://api.example.com"
        />
      </div>
    </BaseNode>
  );
};
