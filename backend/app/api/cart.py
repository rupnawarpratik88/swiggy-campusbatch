from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from backend.app.database import get_db
from backend.app.models.batch import Batch
from backend.app.models.cart_item import CartItem
from backend.app.schemas.cart import CartItemCreate, CartItemResponse, ConsolidatedCartResponse
from backend.app.services.cart_service import get_consolidated_cart

router = APIRouter(tags=["Group Cart"])


@router.post(
    "/batches/{batch_id}/items",
    response_model=CartItemResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_cart_item(batch_id: str, data: CartItemCreate, db: Session = Depends(get_db)):
    batch = db.query(Batch).filter(Batch.batch_id == batch_id).first()
    if batch is None:
        raise HTTPException(status_code=404, detail="Batch not found")

    if batch.status == "FULL" and batch.current_members >= batch.max_members:
        # Existing participants may still add items; the batch being full means
        # no new participants, not that its current participants are blocked.
        pass

    cart_item = CartItem(
        batch_id=batch_id,
        student_name=data.student_name.strip(),
        item_name=data.item_name.strip(),
        quantity=data.quantity,
        unit_price=data.unit_price,
    )
    db.add(cart_item)
    db.commit()
    db.refresh(cart_item)
    return cart_item


@router.get(
    "/batches/{batch_id}/cart",
    response_model=ConsolidatedCartResponse,
)
def read_consolidated_cart(batch_id: str, db: Session = Depends(get_db)):
    batch = db.query(Batch).filter(Batch.batch_id == batch_id).first()
    if batch is None:
        raise HTTPException(status_code=404, detail="Batch not found")

    return get_consolidated_cart(db, batch)
