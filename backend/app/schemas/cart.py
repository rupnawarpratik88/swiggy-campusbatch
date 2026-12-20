from decimal import Decimal
from pydantic import BaseModel, Field, ConfigDict


class CartItemCreate(BaseModel):
    student_name: str = Field(min_length=2, max_length=100)
    item_name: str = Field(min_length=2, max_length=150)
    quantity: int = Field(ge=1, le=50)
    unit_price: Decimal = Field(gt=0, le=Decimal("100000"))


class CartItemResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    item_id: str
    batch_id: str
    student_name: str
    item_name: str
    quantity: int
    unit_price: Decimal


class ConsolidatedItem(BaseModel):
    item_name: str
    total_quantity: int
    unit_price: Decimal
    line_total: Decimal


class ConsolidatedCartResponse(BaseModel):
    batch_id: str
    hostel_name: str
    delivery_window: str
    participant_count: int
    distinct_items: int
    total_item_quantity: int
    items_subtotal: Decimal
    items: list[ConsolidatedItem]
