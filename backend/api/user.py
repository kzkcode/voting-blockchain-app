from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_db
from app.models.user import User
from app.schemas.user import UserCreate

router = APIRouter()


@router.get("/")
def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return users


@router.post("/")
def create_user(
    user_data: UserCreate,
    db: Session = Depends(get_db)
):
    user = User(
        email=user_data.email,
        google_id=None,
        has_voted=False
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user