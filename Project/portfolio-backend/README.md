# Portfolio Backend

Backend FastAPI pour le portfolio Vue.

## Installation

```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

pip install -r requirements.txt
```

## Lancer le serveur

```bash
python main.py
```

Ou avec uvicorn :

```bash
uvicorn main:app --reload
```

Le serveur sera disponible sur `http://localhost:8000`

## Documentation interactive

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Routes disponibles

- `GET /` - Message de bienvenue
- `GET /health` - Vérifier l'état du serveur
- `GET /api/items` - Lister les items
- `GET /api/items/{item_id}` - Récupérer un item
- `POST /api/items` - Créer un item
