from sqlalchemy import (
    Boolean,
    Integer,
    String,
)

from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from .base import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
    )

    email: Mapped[str] = mapped_column(
        String,
        unique=True,
    )

    google_id: Mapped[str] = mapped_column(
        String,
        unique=True,
        nullable=True,
    )

    has_voted: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
    )