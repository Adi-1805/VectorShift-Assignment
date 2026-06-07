// timerNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import AvTimerIcon from '@mui/icons-material/AvTimer';

export const TimerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [delay, setDelay] = useState(data?.delay || 1000);

  const handleDelayChange = (e) => {
    const val = parseInt(e.target.value, 10) || 0;
    setDelay(val);
    updateNodeField(id, 'delay', val);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-start`, label: 'Start', style: { top: '50%' } },
    { type: 'source', position: Position.Right, id: `${id}-done`, label: 'Done', style: { top: '50%' } }
  ];

  return (
    <BaseNode
      id={id}
      title="Delay Timer"
      icon={<AvTimerIcon fontSize="medium" />}
      headerBg="linear-gradient(135deg, #8b5cf6, #6d28d9)"
      handles={handles}
    >
      <div className="node-field">
        <label className="field-label">Delay (ms)</label>
        <input
          type="number"
          value={delay}
          onChange={handleDelayChange}
          className="node-input"
          min="0"
          step="100"
        />
      </div>
      <div className="node-text">
        Pauses flow execution for specified duration.
      </div>
    </BaseNode>
  );
};
