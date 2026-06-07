// databaseNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import StorageIcon from '@mui/icons-material/Storage';

export const DatabaseNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [dbType, setDbType] = useState(data?.dbType || 'PostgreSQL');
  const [query, setQuery] = useState(data?.query || 'SELECT * FROM users LIMIT 10;');

  const handleDbTypeChange = (e) => {
    setDbType(e.target.value);
    updateNodeField(id, 'dbType', e.target.value);
  };

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    updateNodeField(id, 'query', e.target.value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-params`, label: 'Params', style: { top: '50%' } },
    { type: 'source', position: Position.Right, id: `${id}-rows`, label: 'Rows', style: { top: '50%' } }
  ];

  return (
    <BaseNode
      id={id}
      title="Database"
      icon={<StorageIcon fontSize="small" />}
      headerBg="linear-gradient(135deg, #0284c7, #0369a1)"
      handles={handles}
    >
      <div className="node-field">
        <label className="field-label">DB Source</label>
        <select value={dbType} onChange={handleDbTypeChange} className="node-select">
          <option value="PostgreSQL">PostgreSQL</option>
          <option value="MongoDB">MongoDB</option>
          <option value="MySQL">MySQL</option>
          <option value="Redis">Redis</option>
        </select>
      </div>
      <div className="node-field">
        <label className="field-label">Query Editor</label>
        <textarea
          value={query}
          onChange={handleQueryChange}
          className="node-textarea"
          style={{ height: '55px', fontFamily: 'monospace' }}
          placeholder="SELECT * FROM table;"
        />
      </div>
    </BaseNode>
  );
};
