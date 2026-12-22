
from fastapi import APIRouter, HTTPException, Query

from backend.app.services.swiggy_mcp import search_restaurants

router = APIRouter(
    prefix="/restaurants",
    tags=["Restaurants"],
)


@router.get("/search")
async def restaurant_search(
    query: str = Query(..., min_length=2, max_length=100),
):
    try:
        results = await search_restaurants(query.strip())

        return {
            "success": True,
            "query": query,
            "restaurants": results,
        }

    except TimeoutError as error:
        raise HTTPException(
            status_code=504,
            detail=str(error),
        )

    except Exception as error:
        raise HTTPException(
            status_code=502,
            detail=f"Swiggy restaurant search failed: {str(error)}",
        )
