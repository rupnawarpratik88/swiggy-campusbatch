
from uuid import uuid4

from sqlalchemy import Column, String, Integer, DateTime, func

from backend.app.database import Base


class Batch(Base):
    __tablename__ = "batches"

    batch_id = Column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid4())
    )

    hostel_name = Column(
        String(100),
        nullable=False
    )

    delivery_window = Column(
        String(50),
        nullable=False
    )

    max_members = Column(
        Integer,
        nullable=False
    )

    current_members = Column(
        Integer,
        nullable=False,
        default=1
    )

    status = Column(
        String(20),
        nullable=False,
        default="OPEN"
    )

    created_at = Column(
        DateTime,
        nullable=False,
        server_default=func.now()
    )

