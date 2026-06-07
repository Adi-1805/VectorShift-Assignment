// filterNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';

export const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [value, setValue] = useState(data?.value || '');

  const handleConditionChange = (e) => {
    setCondition(e.target.value);
    updateNodeField(id, 'condition', e.target.value);
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
    updateNodeField(id, 'value', e.target.value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input`, label: 'Input', style: { top: '50%' } },
    { type: 'source', position: Position.Right, id: `${id}-true`, label: 'True', style: { top: '25%' } },
    { type: 'source', position: Position.Right, id: `${id}-false`, label: 'False', style: { top: '75%' } }
  ];

  return (
    <BaseNode
      id={id}
      title="Condition Filter"
      icon={<FilterAltOutlinedIcon fontSize="medium" />}
      headerBg="linear-gradient(135deg, #ef4444, #b91c1c)"
      handles={handles}
    >
      <div className="node-field">
        <label className="field-label">Condition</label>
        <select value={condition} onChange={handleConditionChange} className="node-select">
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="gt">Greater Than</option>
          <option value="lt">Less Than</option>
        </select>
      </div>
      <div className="node-field">
        <label className="field-label">Match Value</label>
        <input
          type="text"
          value={value}
          onChange={handleValueChange}
          className="node-input"
          placeholder="Value to compare..."
        />
      </div>
    </BaseNode>
  );
};
