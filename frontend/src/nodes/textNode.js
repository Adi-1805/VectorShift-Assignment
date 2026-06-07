// textNode.js

import { useState, useEffect } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import EditNoteIcon from '@mui/icons-material/EditNote';

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const extracted = [];
    let match;
    const text = data?.text || '{{input}}';
    while ((match = regex.exec(text)) !== null) {
      const varName = match[1];
      if (!extracted.includes(varName)) {
        extracted.push(varName);
      }
    }
    return extracted;
  });

  // Extract variables whenever text changes
  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const extracted = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      const varName = match[1];
      if (!extracted.includes(varName)) {
        extracted.push(varName);
      }
    }
    setVariables(extracted);
    updateNodeField(id, 'text', currText);
    updateNodeField(id, 'variables', extracted);
  }, [currText, id, updateNodeField]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Calculate dynamic dimensions
  const lines = currText.split('\n');
  const maxLineLength = Math.max(...lines.map(l => l.length), 15);
  const width = Math.min(500, Math.max(220, maxLineLength * 7.5 + 40));
  const height = Math.min(400, Math.max(120, lines.length * 19 + 80));

  // Build handles
  const variableHandles = variables.map((varName, index) => {
    let topPx;
    if (variables.length === 1) {
      topPx = 65; // Centered vertically in the body content area
    } else {
      const minTop = 50; // Safely below the 36px header
      const maxTop = height - 20; // Safely above the bottom boundary
      topPx = minTop + (index * (maxTop - minTop) / (variables.length - 1));
    }

    return {
      type: 'target',
      position: Position.Left,
      id: `${id}-${varName}`,
      label: varName,
      style: { top: `${topPx}px` }
    };
  });

  const handles = [
    ...variableHandles,
    { type: 'source', position: Position.Right, id: `${id}-output`, label: 'Output' }
  ];

  return (
    <BaseNode
      id={id}
      title="Text"
      icon={<EditNoteIcon fontSize="medium" />}
      headerBg="linear-gradient(135deg, #f59e0b, #d97706)"
      handles={handles}
      style={{ width, height }}
    >
      <div className="node-field" style={{ height: 'calc(100% - 20px)' }}>
        <label className="field-label">Text Content</label>
        <textarea
          value={currText}
          onChange={handleTextChange}
          className="node-textarea"
          style={{ height: 'calc(100% - 22px)' }}
          placeholder="Type here, use {{var}} for inputs..."
        />
      </div>
    </BaseNode>
  );
};
