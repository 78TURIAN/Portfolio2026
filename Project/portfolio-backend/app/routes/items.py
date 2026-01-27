from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class Item(BaseModel):
    id: int
    name: str
    description: str | None = None
    price: float


# Routes d'exemple
@router.get("/items")
def get_items():
    """Récupère la liste des items"""
    return [
        {"id": 1, "name": "Item 1", "description": "Premier item", "price": 10.0},
        {"id": 2, "name": "Item 2", "description": "Deuxième item", "price": 20.0},
    ]


@router.get("/items/{item_id}")
def get_item(item_id: int):
    """Récupère un item par ID"""
    return {"id": item_id, "name": f"Item {item_id}", "price": 15.0}


@router.post("/items")
def create_item(item: Item):
    """Crée un nouvel item"""
    return {"message": "Item créé", "item": item}
