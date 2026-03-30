from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

app = FastAPI()

# Enable CORS (for frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Queue storage
queue_data = []

# Home route
@app.get("/")
def home():
    return {"message": "QueueFlow Backend Running 🚀"}

# Get full queue
@app.get("/queue")
def get_queue():
    return {"queue": queue_data}

# Add token with timestamp
@app.post("/queue/{token}")
def add_token(token: str):
    entry = {
        "token": token,
        "time": datetime.now().strftime("%H:%M:%S")
    }
    queue_data.append(entry)
    return {"message": "Token added", "queue": queue_data}

# Remove first token
@app.delete("/queue")
def remove_token():
    if queue_data:
        removed = queue_data.pop(0)
        return {"removed": removed, "queue": queue_data}
    return {"message": "Queue is empty"}