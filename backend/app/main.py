
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from uuid import uuid4

app = FastAPI(title="Swiggy CampusBatch")

# Temporary in-memory storage
batches = {}


# Request model for creating a batch
class BatchCreate(BaseModel):
    hostel_name: str
    delivery_window: str
    max_members: int


# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to Swiggy CampusBatch!"
    }


# Create a new batch
@app.post("/batches")
def create_batch(batch: BatchCreate):

    if batch.max_members < 2:
        raise HTTPException(
            status_code=400,
            detail="Batch must allow at least 2 members"
        )

    new_batch = {
        "batch_id": str(uuid4()),
        "hostel_name": batch.hostel_name,
        "delivery_window": batch.delivery_window,
        "max_members": batch.max_members,
        "current_members": 1,
        "status": "OPEN"
    }

    batches[new_batch["batch_id"]] = new_batch

    return new_batch


# Join an existing batch
@app.post("/batches/{batch_id}/join")
def join_batch(batch_id: str):

    if batch_id not in batches:
        raise HTTPException(
            status_code=404,
            detail="Batch not found"
        )

    batch = batches[batch_id]

    if batch["status"] == "FULL":
        raise HTTPException(
            status_code=409,
            detail="Batch is full"
        )

    batch["current_members"] += 1

    if batch["current_members"] >= batch["max_members"]:
        batch["status"] = "FULL"

    return batch


# Get all batches
@app.get("/batches")
def get_all_batches():
    return list(batches.values())


# Get one batch by ID
@app.get("/batches/{batch_id}")
def get_batch(batch_id: str):

    if batch_id not in batches:
        raise HTTPException(
            status_code=404,
            detail="Batch not found"
        )

    return batches[batch_id]

