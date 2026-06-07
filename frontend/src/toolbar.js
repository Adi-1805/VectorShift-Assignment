// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="pipeline-toolbar-container">
            <h2 className="toolbar-title">VectorShift Flow Builder</h2>
            <div className="toolbar-nodes-list">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='apiNode' label='API Request' />
                <DraggableNode type='databaseNode' label='Database' />
                <DraggableNode type='filterNode' label='Filter' />
                <DraggableNode type='transformNode' label='Transform' />
                <DraggableNode type='timerNode' label='Delay Timer' />
            </div>
        </div>
    );
};
