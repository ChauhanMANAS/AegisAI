from pathlib import Path

print("Current Working Directory:", Path.cwd())
print("Does .env exist?", Path(".env").exists())

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    """
    Application Configuration loaded from evironment variables.
    """
    app_name: str = "AegisAI"
    app_env: str = "dev"
    debug: bool = True

    api_v1_prefix: str = "/api/v1"

    host: str = "127.0.0.1"
    port: int = 8000

    secret_key: str
    access_token_expire_minutes: int = 30

    mongodb_uri: str
    database_name: str

    openai_api_key: str = ""
    gemini_api_key: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

@lru_cache
def get_settings() -> Settings:
    """
    Return a cached Settings instance. 
    """
    return Settings()

settings = get_settings()

