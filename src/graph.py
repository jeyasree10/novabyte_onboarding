import os

from dotenv import load_dotenv

from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, START, END
from pydantic import BaseModel, Field
from typing import Annotated, TypedDict, List, Literal, Optional

from vectorstore import get_vectorstore

load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env"))

# Define the structured output schema for persona extraction
class PersonaInfo(BaseModel):
    persona: Literal["backend", "frontend", "unknown"] = Field(
        description="The user's primary role (backend or frontend)."
    )
    experience_level: Literal["junior", "senior", "unknown"] = Field(
        description="The user's experience level (junior or senior)."
    )
    reasoning: str = Field(description="Brief explanation for the classification.")

class AgentState(TypedDict):
    messages: Annotated[List[BaseMessage], "The messages in the conversation"]
    persona: str
    experience_level: str
    checklist: List[str]
    verification_results: dict

# Initialize the LLM
github_token = os.environ.get("GITHUB_TOKEN") or os.environ.get("OPENAI_API_KEYAI")
if github_token and github_token.startswith("github_pat"):
    llm = ChatOpenAI(
        model="gpt-4o", 
        temperature=0,
        api_key=github_token,
        base_url="https://models.inference.ai.azure.com"
    )
else:
    # Fallback to standard OpenAI if a regular key is provided
    llm = ChatOpenAI(model="gpt-4o", temperature=0)
def introduction_node(state: AgentState):
    """
    Extracts persona and experience level from messages, or uses existing state.
    """
    print("--- INTRODUCTION NODE ---")
    
    # If we already have the info (e.g., from the web form), skip LLM call
    if state.get("persona") and state.get("experience_level"):
        return state

    structured_llm = llm.with_structured_output(PersonaInfo)
    last_message = state["messages"][-1].content if state["messages"] else ""
    
    # If message is empty and no info, return unknown
    if not last_message:
        return {"persona": "unknown", "experience_level": "unknown"}

    response = structured_llm.invoke(f"Extract persona info from this message: {last_message}")
    
    return {
        "persona": response.persona if response.persona != "unknown" else state.get("persona", ""),
        "experience_level": response.experience_level if response.experience_level != "unknown" else state.get("experience_level", ""),
    }

def generate_checklist_node(state: AgentState):
    """
    Generates a personalized onboarding checklist based on NovaByte standards.
    """
    print("--- GENERATE CHECKLIST NODE ---")
    
    persona = state["persona"]
    experience = state["experience_level"]
    
    checklist = [
        "Setup Slack and Email",
        "Connect to company VPN",
        "Read 'company_overview.md' (FlowEngine & Connector Hub)"
    ]
    
    if persona == "backend":
        checklist.extend([
            "Install Docker (Local environment)",
            "Setup PostgreSQL 15 Main DB",
            "Clone 'Backend-API' repo and setup FastAPI/Express",
            "Review 'engineering_standards.md' (kebab-case, Conventional Commits)"
        ])
    elif persona == "frontend":
        checklist.extend([
            "Install Node.js (v18+) and pnpm",
            "Review React 18, TypeScript, and Tailwind CSS components",
            "Setup State Management (Zustand) and Data Fetching (React Query)",
            "Clone 'Frontend-Web' repo (Vite)"
        ])
        
    if experience == "senior":
        checklist.append("Schedule architectural walkthrough of FlowEngine core")
    else:
        checklist.append("Complete 'GitHub & Git Basics' tutorial for interns")
        
    return {"checklist": checklist}

def verification_node(state: AgentState):
    """
    Simulates calling the MCP server to verify the environment.
    """
    print("--- VERIFICATION NODE ---")
    results = {}
    checklist_raw = state.get("checklist", [])
    checklist = checklist_raw if isinstance(checklist_raw, list) else []
    
    # Using explicit string checks
    for item in checklist:
        item_str = str(item)
        if "Docker" in item_str:
            results["docker"] = "✅ Verified (Simulated)"
        if "Node.js" in item_str:
            results["node"] = "✅ Verified (Simulated)"
        if "pnpm" in item_str:
            results["pnpm"] = "✅ Verified (Simulated)"

    return {"verification_results": results}

def should_continue(state: AgentState):
    if state["persona"] and state["experience_level"]:
        if state.get("checklist") and state.get("verification_results"):
            return "chat"
        return "generate_checklist"
    return "ask_clarification"

def chat_node(state: AgentState):
    print("--- CHAT NODE ---")
    vectorstore = get_vectorstore()
    retriever = vectorstore.as_retriever(search_kwargs={"k": 3})
    
    last_message = state["messages"][-1].content if state["messages"] else ""
    
    # Retrieve relevant docs
    docs = retriever.invoke(last_message)
    context = "\n\n".join([doc.page_content for doc in docs])
    
    persona = state.get("persona", "unknown")
    experience_level = state.get("experience_level", "unknown")
    
    system_prompt = f"""You are NovaByte's AI Onboarding Assistant.
The user is a {experience_level} {persona} engineer (e.g. working with Node.js).
Answer their questions helpfully and accurately using ONLY the following company knowledge.
If the answer is not in the knowledge, say you don't know but offer to connect them with a human mentor.

COMPANY KNOWLEDGE:
{context}
"""
    
    messages_for_llm = [{"role": "system", "content": system_prompt}]
    messages_for_llm.extend(list(state["messages"])[-5:])
    
    response = llm.invoke(messages_for_llm)
    return {"messages": [response]}

def ask_clarification_node(state: AgentState):
    print("--- ASK CLARIFICATION NODE ---")
    return {"messages": [AIMessage(content="Could you please tell me if you are a backend or frontend engineer, and your experience level (junior/senior)?")]}

# Initialize the graph
workflow = StateGraph(AgentState)

workflow.add_node("introduction", introduction_node)
workflow.add_node("generate_checklist", generate_checklist_node)
workflow.add_node("ask_clarification", ask_clarification_node)
workflow.add_node("verification", verification_node)
workflow.add_node("chat", chat_node)

workflow.add_edge(START, "introduction")

workflow.add_conditional_edges(
    "introduction",
    should_continue,
    {
        "generate_checklist": "generate_checklist",
        "ask_clarification": "ask_clarification",
        "chat": "chat"
    }
)

workflow.add_edge("generate_checklist", "verification")
workflow.add_edge("verification", "chat")
workflow.add_edge("ask_clarification", END)
workflow.add_edge("chat", END)

app = workflow.compile()

if __name__ == "__main__":
    test_messages = [HumanMessage(content="I'm a senior backend developer starting today.")]
    initial_state = {
        "messages": test_messages,
        "persona": "",
        "experience_level": "",
        "checklist": [],
        "verification_results": {}
    }
    
    print("Running test graph...")
    # results = app.invoke(initial_state)
    # print(f"Checklist: {results.get('checklist')}")
    # print(f"Verification: {results.get('verification_results')}")
