import React from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const BaseNode = ({
  id,
  title,
  children,
  handles = [],
  style = {},
  headerBg = 'linear-gradient(135deg, #6366f1, #4f46e5)',
  icon
}) => {
  const deleteNode = useStore((state) => state.deleteNode);

  return (
    <div 
      className="base-node"
      style={{
        ...style
      }}
    >
      {/* Node Header */}
      <div className="base-node-header" style={{ background: headerBg }}>
        <div className="base-node-header-title">
          {icon && <span className="base-node-icon">{icon}</span>}
          <span className="base-node-title-text">{title}</span>
        </div>
        <button 
          className="base-node-delete-btn" 
          onClick={(e) => {
            e.stopPropagation();
            if (deleteNode) deleteNode(id);
          }}
          title="Delete Node"
        >
          &times;
        </button>
      </div>

      {/* Node Content */}
      <div className="base-node-content">
        {children}
      </div>

      {/* Node Handles */}
      {handles.map((h, i) => {
        const isLeft = h.position === Position.Left;
        const isRight = h.position === Position.Right;
        
        return (
          <div key={h.id || i} className="handle-wrapper">
            <Handle
              type={h.type}
              position={h.position}
              id={h.id}
              style={{
                ...h.style
              }}
              className={`custom-handle ${h.className || ''}`}
            />
            {h.label && (
              <span 
                className={`handle-label ${isLeft ? 'label-left' : 'label-right'}`}
                style={{
                  position: 'absolute',
                  top: h.style?.top ? `calc(${h.style.top} - 8px)` : '50%',
                  transform: h.style?.top ? 'none' : 'translateY(-50%)',
                  left: isLeft ? '12px' : 'auto',
                  right: isRight ? '12px' : 'auto',
                  fontSize: '9px',
                  color: '#94a3b8',
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                {h.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
