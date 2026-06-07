from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()

# Enable CORS middleware to allow cross-origin requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(data: PipelineData):
    nodes = data.nodes
    edges = data.edges

    num_nodes = len(nodes)
    num_edges = len(edges)

    # Construct the graph adjacency list
    adj = {}
    for node in nodes:
        adj[node['id']] = []
        
    for edge in edges:
        source = edge['source']
        target = edge['target']
        if source not in adj:
            adj[source] = []
        if target not in adj:
            adj[target] = []
        adj[source].append(target)

    # DFS Cycle Detection (Graph Coloring Algorithm)
    # visited states: 0 = unvisited (White), 1 = visiting (Gray), 2 = visited (Black)
    visited = {node_id: 0 for node_id in adj}

    def has_cycle(u: str) -> bool:
        visited[u] = 1  # Mark as visiting
        for v in adj.get(u, []):
            if visited.get(v, 0) == 1:
                return True  # Found an back-edge (cycle detected)
            if visited.get(v, 0) == 0:
                if has_cycle(v):
                    return True
        visited[u] = 2  # Mark as fully visited
        return False

    is_dag = True
    for node_id in adj:
        if visited[node_id] == 0:
            if has_cycle(node_id):
                is_dag = False
                break

    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }
