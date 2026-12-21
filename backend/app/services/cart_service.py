
from collections import defaultdict
from decimal import Decimal

from sqlalchemy.orm import Session

from backend.app.models.batch import Batch
from backend.app.models.cart_item import CartItem


def get_consolidated_cart(db: Session, batch: Batch) -> dict:
    rows = (
        db.query(CartItem)
        .filter(CartItem.batch_id == batch.batch_id)
        .order_by(CartItem.item_name.asc(), CartItem.created_at.asc())
        .all()
    )

    grouped = {}
    participants = set()

    for row in rows:
        item_name = (row.item_name or "").strip()
        student_name = (row.student_name or "").strip()

        if not item_name:
            continue

        quantity = int(row.quantity or 0)
        if quantity <= 0:
            continue

        unit_price = Decimal(str(row.unit_price or 0))
        key = (item_name.casefold(), unit_price)

        if key not in grouped:
            grouped[key] = {
                "name": item_name,
                "quantity": 0,
                "unit_price": unit_price,
            }

        grouped[key]["quantity"] += quantity

        if student_name:
            participants.add(student_name.casefold())

    items = []
    subtotal = Decimal("0.00")
    total_quantity = 0

    for value in grouped.values():
        quantity = value["quantity"]
        price = value["unit_price"]

        line_total = (price * quantity).quantize(
            Decimal("0.01")
        )

        items.append({
            "item_name": value["name"],
            "total_quantity": quantity,
            "unit_price": price,
            "line_total": line_total,
        })

        subtotal += line_total
        total_quantity += quantity

    items.sort(key=lambda item: item["item_name"].casefold())

    return {
        "batch_id": batch.batch_id,
        "hostel_name": batch.hostel_name,
        "delivery_window": batch.delivery_window,
        "participant_count": len(participants),
        "distinct_items": len(items),
        "total_item_quantity": total_quantity,
        "items_subtotal": subtotal.quantize(Decimal("0.01")),
        "items": items,
    }
