from models.base import Base
from models.user import User
from models.vote import Vote

from db import engine


Base.metadata.create_all(bind=engine)