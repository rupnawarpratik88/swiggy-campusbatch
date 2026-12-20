
from sqlalchemy import Column, String, Integer
from uuid import uuid4

from backend.app.database import Base


class Batch(Base):
    __tablename__ = "batches"

    batch_id = Column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid4())
    )

    hostel_name = Column(String(100), nullable=False)

    delivery_window = Column(String(50), nullable=False)

    max_members = Column(Integer, nullable=False)

    current_members = Column(Integer, default=1, nullable=False)

    status = Column(String(20), default="OPEN", nullable=False)
