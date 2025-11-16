"""Simple server-side config store for local development.

This stores non-sensitive settings in a JSON file under server/storage.
For secrets (like API keys) this is acceptable for local development but
not recommended for production. Consider using environment variables or a
secret manager in production.
"""
import json
from pathlib import Path
from typing import Any

BASE = Path(__file__).resolve().parent.parent / "storage"
BASE.mkdir(parents=True, exist_ok=True)
CONFIG_PATH = BASE / "server_config.json"


def _read() -> dict:
    if not CONFIG_PATH.exists():
        return {}
    try:
        return json.loads(CONFIG_PATH.read_text(encoding='utf-8'))
    except Exception:
        return {}


def _write(d: dict):
    CONFIG_PATH.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding='utf-8')


def get_setting(key: str, default: Any = None) -> Any:
    data = _read()
    return data.get(key, default)


def set_setting(key: str, value: Any):
    data = _read()
    data[key] = value
    _write(data)


def delete_setting(key: str):
    data = _read()
    if key in data:
        del data[key]
        _write(data)
