// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import SmartToyIcon from '@mui/icons-material/SmartToy';

export const LLMNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-system`, label: 'System', style: { top: `${100 / 3}%` } },
    { type: 'target', position: Position.Left, id: `${id}-prompt`, label: 'Prompt', style: { top: `${200 / 3}%` } },
    { type: 'source', position: Position.Right, id: `${id}-response`, label: 'Response' }
  ];

  return (
    <BaseNode
      id={id}
      title="LLM"
      icon={<SmartToyIcon fontSize="medium" />}
      headerBg="linear-gradient(135deg, #a855f7, #7c3aed)"
      handles={handles}
    >
      <div className="node-text">
        This is a Large Language Model. Connect System instructions and user Prompts to get a Response.
      </div>
    </BaseNode>
  );
};
