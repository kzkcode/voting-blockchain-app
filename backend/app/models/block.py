from sqlalchemy import (
    Integer,
    String,
)

from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from .base import Base


class Block(Base):

    __tablename__ = "blocks"


    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
    )


    index: Mapped[int] = mapped_column(
        Integer,
        unique=True,
    )


    previous_hash: Mapped[str] = mapped_column(
        String,
    )


    timestamp: Mapped[int] = mapped_column(
        Integer,
    )


    nonce: Mapped[int] = mapped_column(
        Integer,
        default=0,
    )


    hash: Mapped[str] = mapped_column(
        String,
        unique=True,
    )