from fastapi import APIRouter, HTTPException, Response
from server.services import storage
import os

router = APIRouter()


@router.get("/{doc_id}/{path:path}")
def get_file(doc_id: str, path: str):
    try:
        data = storage.read_file(doc_id, path)
        # try to infer content-type
        return Response(content=data, media_type="application/octet-stream")
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="File not found")
