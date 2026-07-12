from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.auth.google import verify_google_token


router = APIRouter()


class GoogleLoginRequest(BaseModel):
    credential: str



@router.post("/google")
def google_login(
    data: GoogleLoginRequest
):

    user_info = verify_google_token(
        data.credential
    )

    if user_info is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Google token"
        )


    return user_info