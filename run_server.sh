#!/bin/bash
# Bash script to run the FastAPI backend server
# Must be run from the repo root

echo "Starting FastAPI backend server..."

# Activate virtual environment if it exists
if [ -f "./server/.venv/bin/activate" ]; then
    echo "Activating virtual environment..."
    source ./server/.venv/bin/activate
else
    echo "Warning: Virtual environment not found at ./server/.venv/bin/activate"
fi

# Run uvicorn from the repo root
echo "Starting uvicorn on http://localhost:8000"
uvicorn server.main:app --reload --host 0.0.0.0 --port 8000
