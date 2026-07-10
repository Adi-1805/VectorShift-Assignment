# VectorShift Flow Builder

VectorShift Flow Builder is a drag-and-drop visual interface for constructing and validating complex processing pipelines. Users can arrange modular nodes—such as Inputs, Outputs, LLMs, Text templating, Database queries, and Filters—on an interactive canvas, connect them with animated edges, and submit the pipeline for topological graph validation.

The project is structured with a **React Flow** frontend (managing state via **Zustand**) and a **FastAPI** Python backend (running graph parsing and Directed Acyclic Graph (DAG) cycle detection).

Check out the Demo at [https://youtu.be/hnNfTReN3A0](https://youtu.be/hnNfTReN3A0).

---

## Key Features

1. **Obsidian Space Aesthetics**: Premium glassmorphic interface featuring a dark palette, smooth transitions, custom scrollbars, and customized gradients.
2. **Modular Node Library**:
   * **Input Node**: Captures parameter names and types.
   * **Output Node**: Emits results.
   * **LLM Node**: Standard prompt execution interface.
   * **Text Node**: Features **dynamic handle generation**. Typing a variable like `{{my_variable}}` instantly updates the DOM to render a corresponding target handle.
   * **Database Node**: Selects database sources (PostgreSQL, MongoDB, etc.) and offers an integrated Query Editor.
   * **Condition Filter Node**: Implements logical routing (Equals, Contains, Greater Than, Less Than) with dual `True` and `False` source branches.
   * **Data Transform Node**: Performs data conversions (Parse JSON, To Uppercase, To Lowercase, Stringify).
   * **Delay Timer Node**: Suspends pipeline execution for a configurable millisecond duration.
   * **API Request Node**: Executes customized HTTP requests (`GET`, `POST`, `PUT`, `DELETE`).
3. **MUI Styling Integration**: All node headers, drag-and-drop handles, and toolbox items are visually mapped to stylized Material-UI icons.
4. **Topological Graph Validation**: Hitting "Submit Pipeline" queries the backend to parse the visual structure and verify if the connections form a valid **Directed Acyclic Graph (DAG)** with no recursive loops.

---

## Project Structure

```text
├── backend/
│   ├── main.py             # FastAPI App & Cycle Detection Algorithm
│   └── requirements.txt    # Python dependencies
└── frontend/
    ├── public/
    ├── src/
    │   ├── nodes/
    │   │   ├── BaseNode.js # Custom reusable base container wrapper
    │   │   ├── apiNode.js
    │   │   ├── databaseNode.js
    │   │   ├── filterNode.js
    │   │   ├── inputNode.js
    │   │   ├── llmNode.js
    │   │   ├── outputNode.js
    │   │   ├── textNode.js
    │   │   ├── timerNode.js
    │   │   └── transformNode.js
    │   ├── App.js          # Core App entry point
    │   ├── draggableNode.js# Sidebar Node list (Drag sources)
    │   ├── index.css       # Obsidian Space design system styles
    │   ├── store.js        # Zustand state store
    │   ├── submit.js       # Submit Button & Analysis Modal
    │   ├── toolbar.js      # Nodes toolbar component
    │   └── ui.js           # React Flow workspace canvas
    └── package.json        # Frontend React/npm dependencies
```

---

## Prerequisites

* **Node.js** (v18.x or higher)
* **npm** (v9.x or higher)
* **Python** (v3.9 or higher)
* **pip** (Python package installer)

---

## Installation & Setup

### 1. Backend Setup (FastAPI)

1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. (Recommended) Create and activate a virtual environment:
   ```bash
   # Create environment
   python -m venv venv
   
   # Activate environment (Windows PowerShell)
   .\venv\Scripts\Activate.ps1
   
   # Activate environment (macOS/Linux Bash)
   source venv/bin/activate
   ```
3. Install the required Python packages:
   ```bash
   pip install fastapi uvicorn pydantic watchfiles
   ```
4. Start the backend server using **Uvicorn**:
   ```bash
   uvicorn main:app --reload --port 8002
   ```
   *Note: We run the backend on port `8002` to bypass port `8000` conflicts common with local setups running Docker Desktop or WSL.*

---

### 2. Frontend Setup (React)

1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to:
   ```text
   http://localhost:3000
   ```

---

## How to Build and Validate a Flow

1. **Preloaded Demo**: On initial load, the canvas contains a pre-built **10-node complex pipeline** demonstrating structural routing, DB lookup, prompt compiling, LLM execution, formatting transform, filtering logic, delay timeouts, and api-logging status.
2. **Arranging Nodes**:
   * Drag any node from the top toolbar list and drop it on the canvas.
   * Pan around by dragging the canvas background.
   * Zoom using the scroll wheel or the floating controls (bottom-left).
3. **Connecting Nodes**:
   * Hover over any handle circle (purple indicator).
   * Click and drag a connection line from a source handle (right side) to a target handle (left side).
4. **Deleting Nodes or Edges**:
   * **Edges**: Click a connection line to highlight it, then press the `Delete` or `Backspace` key on your keyboard.
   * **Nodes**: Click the `×` button on any node's header card.
5. **Testing DAG Integrity**:
   * Click the **Submit Pipeline** button at the bottom of the screen.
   * A pop-up modal will display metrics returned by the backend: **Node Count**, **Edge Count**, and whether the graph forms a valid **DAG** (cycle-free) or has a loop error.

---

## DAG Validation Engine (Under the Hood)

The validation endpoint (`/pipelines/parse` POST) uses a **Depth-First Search (DFS) Graph Coloring Algorithm** to check if the user's connections contain cyclic loops.

### The Algorithm:
1. **Adjacency List Construction**: The backend parses incoming nodes and edges to construct a map representing the topology of the system.
2. **Three-State Node Coloring**:
   * `0 (White)`: Unvisited.
   * `1 (Gray)`: Visiting (currently in the DFS stack recursion tree).
   * `2 (Black)`: Visited (explored completely).
3. **Cycle Check**: During recursive traversal, if the DFS hits a node marked as `1 (Gray)`, it has found a back-edge, signifying that a **cyclic loop exists** (graph is not a DAG).
4. **Return Results**: The API replies with `is_dag: true` only if all recursion trees complete without encountering a loop.
