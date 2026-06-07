// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [
      {
        id: 'customInput-1',
        type: 'customInput',
        position: { x: 50, y: 150 },
        data: { id: 'customInput-1', nodeType: 'customInput', inputName: 'user_prompt', inputType: 'Text' }
      },
      {
        id: 'databaseNode-1',
        type: 'databaseNode',
        position: { x: 50, y: 380 },
        data: { id: 'databaseNode-1', nodeType: 'databaseNode', query: 'SELECT context FROM knowledge_base WHERE match = 1 LIMIT 1;' }
      },
      {
        id: 'text-1',
        type: 'text',
        position: { x: 380, y: 220 },
        data: { id: 'text-1', nodeType: 'text', text: 'Prompt: Respond to: {{user_prompt}}.\nContext: {{db_context}}.' }
      },
      {
        id: 'llm-1',
        type: 'llm',
        position: { x: 780, y: 240 },
        data: { id: 'llm-1', nodeType: 'llm' }
      },
      {
        id: 'transformNode-1',
        type: 'transformNode',
        position: { x: 1080, y: 240 },
        data: { id: 'transformNode-1', nodeType: 'transformNode', transformType: 'lowercase' }
      },
      {
        id: 'filterNode-1',
        type: 'filterNode',
        position: { x: 1380, y: 240 },
        data: { id: 'filterNode-1', nodeType: 'filterNode', condition: 'contains', value: 'error' }
      },
      {
        id: 'apiNode-1',
        type: 'apiNode',
        position: { x: 1680, y: 120 },
        data: { id: 'apiNode-1', nodeType: 'apiNode', method: 'POST', url: 'https://api.example.com/log' }
      },
      {
        id: 'timerNode-1',
        type: 'timerNode',
        position: { x: 1680, y: 380 },
        data: { id: 'timerNode-1', nodeType: 'timerNode', delay: 1500 }
      },
      {
        id: 'customOutput-1',
        type: 'customOutput',
        position: { x: 1980, y: 380 },
        data: { id: 'customOutput-1', nodeType: 'customOutput', outputName: 'assistant_response', outputType: 'Text' }
      },
      {
        id: 'customOutput-2',
        type: 'customOutput',
        position: { x: 1980, y: 120 },
        data: { id: 'customOutput-2', nodeType: 'customOutput', outputName: 'error_log_status', outputType: 'Text' }
      }
    ],
    edges: [
      {
        id: 'e-input-text',
        source: 'customInput-1',
        sourceHandle: 'customInput-1-value',
        target: 'text-1',
        targetHandle: 'text-1-user_prompt',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-db-text',
        source: 'databaseNode-1',
        sourceHandle: 'databaseNode-1-result',
        target: 'text-1',
        targetHandle: 'text-1-db_context',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-text-llm',
        source: 'text-1',
        sourceHandle: 'text-1-output',
        target: 'llm-1',
        targetHandle: 'llm-1-prompt',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-llm-transform',
        source: 'llm-1',
        sourceHandle: 'llm-1-response',
        target: 'transformNode-1',
        targetHandle: 'transformNode-1-input',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-transform-filter',
        source: 'transformNode-1',
        sourceHandle: 'transformNode-1-output',
        target: 'filterNode-1',
        targetHandle: 'filterNode-1-input',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-filter-api',
        source: 'filterNode-1',
        sourceHandle: 'filterNode-1-true',
        target: 'apiNode-1',
        targetHandle: 'apiNode-1-payload',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-api-output',
        source: 'apiNode-1',
        sourceHandle: 'apiNode-1-response',
        target: 'customOutput-2',
        targetHandle: 'customOutput-2-value',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-filter-timer',
        source: 'filterNode-1',
        sourceHandle: 'filterNode-1-false',
        target: 'timerNode-1',
        targetHandle: 'timerNode-1-start',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      },
      {
        id: 'e-timer-output',
        source: 'timerNode-1',
        sourceHandle: 'timerNode-1-done',
        target: 'customOutput-1',
        targetHandle: 'customOutput-1-value',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
      }
    ],
    nodeIDs: {
      customInput: 1,
      text: 1,
      databaseNode: 1,
      llm: 1,
      transformNode: 1,
      filterNode: 1,
      apiNode: 1,
      timerNode: 1,
      customOutput: 2
    },
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            node.data = { ...node.data, [fieldName]: fieldValue };
          }
  
          return node;
        }),
      });
    },
    deleteNode: (nodeId) => {
      set({
        nodes: get().nodes.filter((node) => node.id !== nodeId),
        edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
      });
    },
  }));
