from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore", case_sensitive=False)

    deepl_api_key: str = ""
    # Use https://api-free.deepl.com for DeepL API Free accounts.
    # Use https://api.deepl.com for DeepL API Pro accounts.
    deepl_api_url: str = "https://api-free.deepl.com"
    cors_origins: str = "http://localhost:5173"
    max_text_length: int = 5000

    @property
    def origins(self) -> list[str]:
        return [o.strip().rstrip("/") for o in self.cors_origins.split(",") if o.strip()]


settings = Settings()
