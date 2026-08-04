from models.base import Base
from models.user import User
from models.vote import Vote
from models.block import Block

from db import engine


Base.metadata.create_all(bind=engine)