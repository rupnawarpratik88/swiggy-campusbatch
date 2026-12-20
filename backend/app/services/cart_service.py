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

    grouped = defaultdict(lambda: {"quantity": 0, "unit_price": None})
    participants = set()

    for row in rows:
        key = row.item_name.strip().casefold()
        grouped[key]["name"] = row.item_name.strip()
        grouped[key]["quantity"] += row.quantity
        # The same named item can have different prices. Keep each price tier separate
        # so the displayed subtotal remains mathematically accurate.
        price_key = (key, Decimal(row.unit_price))
        grouped.setdefault(price_key, {"name": row.item_name.strip(), "quantity": 0, "unit_price": Decimal(row.unit_price)})
        grouped[price_key]["quantity"] += row.quantity
        participants.add(row.student_name.strip().casefold())

    items = []
    subtotal = Decimal("0.00")
    total_quantity = 0

    for value in grouped.values():
        if not isinstance(value, dict) or "unit_price" not in value:
            continue
        qty = value["quantity"]
        price = value["unit_price"]
        line_total = (price * qty).quantize(Decimal("0.01"))
        items.append({
            "item_name": value["name"],
            "total_quantity": qty,
            "unit_price": price,
            "line_total": line_total,
        })
        subtotal += line_total
        total_quantity += qty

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
