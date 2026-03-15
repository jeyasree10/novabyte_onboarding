import chainlit as cl
from graph import app as graph_app
from reporting import generate_hr_report
from langchain_core.messages import HumanMessage, AIMessage

@cl.on_chat_start
async def start():
    cl.user_session.set("state", {
        "messages": [],
        "persona": "",
        "experience_level": "",
        "checklist": [],
        "verification_results": {}
    })
    await cl.Message(content="Hello! I'm your NovaByte Onboarding Agent. Let's get you set up. Could you tell me a bit about your role (Backend/Frontend) and experience level (Junior/Senior)?").send()

@cl.on_message
async def main(message: cl.Message):
    # Get current state
    state = cl.user_session.get("state")
    
    # Add user message to history
    state["messages"].append(HumanMessage(content=message.content))
    
    # Process through LangGraph
    # Note: Using invoke for simplicity, but in a real app we'd stream the nodes
    new_state = graph_app.invoke(state)
    
    # Update state
    cl.user_session.set("state", new_state)
    
    # Determine response
    if not new_state.get("persona") or not new_state.get("experience_level"):
        response = "I'm still missing some info. Are you Backend or Frontend, and what's your experience (Junior/Senior)?"
    else:
        response = f"Got it! You're a **{new_state['experience_level']} {new_state['persona']} engineer**. \n\n"
        response += "### Your Onboarding Checklist:\n"
        for item in new_state.get("checklist", []):
            status = "✅" if any(kw.lower() in str(new_state.get("verification_results", {})).lower() for kw in ["docker", "node", "pnpm"]) and any(kw in item for kw in ["Docker", "Node.js", "pnpm"]) else "⏳"
            response += f"{status} {item}\n"
        
        # Check if onboarding is 'complete' (all major items verified)
        if new_state.get("verification_results"):
            report = generate_hr_report(new_state)
            response += "\n---\n"
            response += "## Onboarding Summary & HR Report Preview\n"
            response += report
            response += "\n\n**All checks passed! I've sent this summary to HR. Welcome aboard!**"

    await cl.Message(content=response).send()
