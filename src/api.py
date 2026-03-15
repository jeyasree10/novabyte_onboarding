from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from graph import app as graph_app
from langchain_core.messages import HumanMessage, AIMessage
import os
import json
import uuid

app = FastAPI(title="NovaByte Onboarding API")

USERS_FILE = os.path.join(os.path.dirname(__file__), "users.json")

def load_users() -> dict:
    if not os.path.exists(USERS_FILE):
        return {}
    try:
        with open(USERS_FILE, "r") as f:
            return json.load(f)
    except:
        return {}

def save_users(users):
    with open(USERS_FILE, "w") as f:
        json.dump(users, f, indent=4)

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
class ChatMessage(BaseModel):
    text: str
    role: str

class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str
    level: str
    github: Optional[str] = ""

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class UserProfile(BaseModel):
    id: str
    name: str
    email: str
    role: str
    level: str
    github: str

class OnboardingRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []
    persona: Optional[str] = ""
    experience_level: Optional[str] = ""

class OnboardingResponse(BaseModel):
    response: str
    checklist: List[str]
    persona: str
    experience_level: str
    verification_results: dict

@app.post("/register", response_model=UserProfile)
async def register(request: RegisterRequest):
    users: dict = load_users()
    if request.email in users:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )
    
    user_id = str(uuid.uuid4())
    user_data = {
        "id": user_id,
        "name": request.name,
        "email": request.email,
        "password": request.password, # Plaintext for mockup purposes
        "role": request.role,
        "level": request.level,
        "github": request.github
    }
    users[request.email] = user_data
    save_users(users)
    
    # Return user profile without password
    return UserProfile(**{k: v for k, v in user_data.items() if k != "password"})

@app.post("/login", response_model=UserProfile)
async def login(request: LoginRequest):
    users: dict = load_users()
    user = users.get(request.email)
    
    if user is None or user.get("password") != request.password:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
        
    return UserProfile(**{k: v for k, v in dict(user).items() if k != "password"})

@app.post("/chat", response_model=OnboardingResponse)
async def chat(request: OnboardingRequest):
    try:
        # Convert history to LangChain messages
        messages = []
        for msg in request.history:
            if msg.role == "user":
                messages.append(HumanMessage(content=msg.text))
            else:
                messages.append(AIMessage(content=msg.text))
        
        messages.append(HumanMessage(content=request.message))

        # Initial state for LangGraph
        initial_state = {
            "messages": messages,
            "persona": request.persona or "",
            "experience_level": request.experience_level or "",
            "checklist": [],
            "verification_results": {}
        }

        # Invoke the graph
        print(f"Invoking graph with {len(messages)} messages...")
        result = await graph_app.ainvoke(initial_state)
        print("Graph invocation successful.")

        # Get the AI response
        last_msg = "No response generated."
        if result.get("messages"):
            last_msg = result["messages"][-1].content

        print(f"Preparing response with persona: {result.get('persona')}")
        
        response_data = {
            "response": str(last_msg),
            "checklist": result.get("checklist") or [],
            "persona": result.get("persona") or "",
            "experience_level": result.get("experience_level") or "",
            "verification_results": result.get("verification_results") or {}
        }
        
        return OnboardingResponse(**response_data)

    except Exception as e:
        import traceback
        print("--- BACKEND ERROR ---")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
