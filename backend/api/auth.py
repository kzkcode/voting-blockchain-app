from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.auth.google import verify_google_token
from app.auth.jwt import create_access_token
from app.dependencies import get_db
from app.models.user import User


router = APIRouter()


class GoogleLoginRequest(BaseModel):
    credential: str


@router.post("/google")
def google_login(
    data: GoogleLoginRequest,
    db: Session = Depends(get_db)
):

    # Google ID Tokenを検証
    user_info = verify_google_token(data.credential)

    if user_info is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Google token"
        )

    # usersテーブルから検索
    user = (
        db.query(User)
        .filter(User.email == user_info["email"])
        .first()
    )

    # 初回ログインなら新規作成
    if user is None:
        user = User(
            email=user_info["email"],
            google_id=user_info["google_id"],
            has_voted=False
        )

        db.add(user)
        db.commit()
        db.refresh(user)

    access_token = create_access_token(
        {
            "user_id": user.id,
            "email": user.email,
        }
    )

    # 既存ユーザーまたは新規作成ユーザーを返す
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "google_id": user.google_id,
            "has_voted": user.has_voted,
        }
    }