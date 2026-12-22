
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from backend.app.database import Base, engine, get_db
from backend.app.models import Batch, CartItem
from backend.app.api.cart import router as cart_router
from backend.app.api.restaurants import router as restaurants_router


# Register all models before creating database tables.
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Swiggy CampusBatch API",
    description="Hostel group food-ordering and delivery batch platform",
    version="1.3.0",
)

# Allow the React frontend to access the API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://campusbatch.vercel.app",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routers.
app.include_router(cart_router)
app.include_router(restaurants_router)


class BatchCreate(BaseModel):
    hostel_name: str = Field(min_length=2, max_length=100)
    delivery_window: str = Field(min_length=2, max_length=50)
    max_members: int = Field(ge=2, le=100)


@app.get("/")
def home():
    return {
        "message": "Swiggy CampusBatch API is running",
        "database": "MySQL connected",
        "features": [
            "batch management",
            "individual cart items",
            "group cart consolidation",
            "Swiggy restaurant discovery",
        ],
    }


@app.post("/batches", status_code=201)
def create_batch(data: BatchCreate, db: Session = Depends(get_db)):
    batch = Batch(
        hostel_name=data.hostel_name,
        delivery_window=data.delivery_window,
        max_members=data.max_members,
        current_members=1,
        status="OPEN",
    )

    db.add(batch)
    db.commit()
    db.refresh(batch)

    return batch


@app.get("/batches")
def get_all_batches(db: Session = Depends(get_db)):
    return (
        db.query(Batch)
        .order_by(Batch.created_at.desc())
        .all()
    )


@app.get("/batches/{batch_id}")
def get_batch(batch_id: str, db: Session = Depends(get_db)):
    batch = (
        db.query(Batch)
        .filter(Batch.batch_id == batch_id)
        .first()
    )

    if batch is None:
        raise HTTPException(
            status_code=404,
            detail="Batch not found",
        )

    return batch


@app.post("/batches/{batch_id}/join")
def join_batch(batch_id: str, db: Session = Depends(get_db)):
    batch = (
        db.query(Batch)
        .filter(Batch.batch_id == batch_id)
        .with_for_update()
        .first()
    )

    if batch is None:
        raise HTTPException(
            status_code=404,
            detail="Batch not found",
        )

    if batch.status == "FULL" or batch.current_members >= batch.max_members:
        raise HTTPException(
            status_code=409,
            detail="Batch is full",
        )

    batch.current_members += 1

    if batch.current_members >= batch.max_members:
        batch.status = "FULL"

    db.commit()
    db.refresh(batch)

    return batch
