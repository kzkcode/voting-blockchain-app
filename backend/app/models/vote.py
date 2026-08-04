from sqlalchemy import (
    ForeignKey,
    Integer,
    String,
)

from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from .base import Base


class Vote(Base):
    __tablename__ = "votes"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id")
    )

    block_id: Mapped[int] = mapped_column(
        ForeignKey("blocks.id"),
        nullable=True,
    )

    vote_data: Mapped[str] = mapped_column(
        String
    )

    voter_public_key: Mapped[str] = mapped_column(
        String
    )

    signature: Mapped[str] = mapped_column(
        String
    )