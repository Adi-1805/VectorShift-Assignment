// transformNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import TransformIcon from '@mui/icons-material/Transform';

export const TransformNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [transformType, setTransformType] = useState(data?.transformType || 'JSON.parse');

  const handleTransformChange = (e) => {
    setTransformType(e.target.value);
    updateNodeField(id, 'transformType', e.target.value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input`, label: 'Input Data', style: { top: '50%' } },
    { type: 'source', position: Position.Right, id: `${id}-output`, label: 'Output Data', style: { top: '50%' } }
  ];

  return (
    <BaseNode
      id={id}
      title="Data Transform"
      icon={<TransformIcon fontSize="medium" />}
      headerBg="linear-gradient(135deg, #10b981, #047857)"
      handles={handles}
    >
      <div className="node-field">
        <label className="field-label">Conversion Type</label>
        <select value={transformType} onChange={handleTransformChange} className="node-select">
          <option value="JSON.parse">Parse JSON</option>
          <option value="uppercase">To Uppercase</option>
          <option value="lowercase">To Lowercase</option>
          <option value="stringify">Stringify Payload</option>
        </select>
      </div>
      <div className="node-text">
        Takes structured input and converts it based on the rule selected.
      </div>
    </BaseNode>
  );
};
