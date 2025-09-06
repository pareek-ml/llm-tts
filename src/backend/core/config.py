# Backend Configuration
import os


class Settings:
    PROJECT_NAME: str = "LLM TTS"
    PROJECT_VERSION: str = "1.0.0"
    MODEL_PATH: str = os.getenv("MODEL_PATH", "models/")


settings = Settings()
