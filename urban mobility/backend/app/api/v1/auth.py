from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from app.schemas.schemas import UserCreate, UserOut, Token
from app.core.security import get_password_hash, verify_password, create_access_token, decode_token

router = APIRouter(prefix="/auth", tags=["Authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

# In-memory demo user repository
MOCK_USERS_DB = {
    "admin@smartroad.ai": {
        "id": 1,
        "email": "admin@smartroad.ai",
        "hashed_password": get_password_hash("admin123"),
        "full_name": "Chief Traffic Engineer",
        "role": "municipal_admin"
    },
    "driver@ambulance.org": {
        "id": 2,
        "email": "driver@ambulance.org",
        "hashed_password": get_password_hash("driver123"),
        "full_name": "Emergency Captain Roy",
        "role": "emergency_driver"
    }
}

@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def register_user(user: UserCreate):
    if user.email in MOCK_USERS_DB:
        raise HTTPException(status_code=400, detail="User email already registered")
    
    new_user = {
        "id": len(MOCK_USERS_DB) + 1,
        "email": user.email,
        "hashed_password": get_password_hash(user.password),
        "full_name": user.full_name,
        "role": user.role or "citizen"
    }
    MOCK_USERS_DB[user.email] = new_user
    return new_user

@router.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = MOCK_USERS_DB.get(form_data.username)
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(subject=user["email"], role=user["role"])
    return {"access_token": access_token, "token_type": "bearer", "role": user["role"]}

def get_current_user(token: str = Depends(oauth2_scheme)):
    payload = decode_token(token)
    if not payload:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    email = payload.get("sub")
    user = MOCK_USERS_DB.get(email)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user
