from uuid import uuid4

from sqlalchemy import Column, String, Integer, Numeric, DateTime, ForeignKey, func

from backend.app.database import Base


class CartItem(Base):
    __tablename__ = "cart_items"

    item_id = Column(String(36), primary_key=True, default=lambda: str(uuid4()))
    batch_id = Column(String(36), ForeignKey("batches.batch_id"), nullable=False, index=True)
    student_name = Column(String(100), nullable=False)
    item_name = Column(String(150), nullable=False, index=True)
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Numeric(10, 2), nullable=False)
    created_at = Column(DateTime, nullable=False, server_default=func.now())
