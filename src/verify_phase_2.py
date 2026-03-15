from langchain_core.messages import HumanMessage
from graph import app
import os
from dotenv import load_dotenv

load_dotenv()

def test_phase_2():
    print("--- Testing Phase 2: Personas & Dialogue ---")
    
    # 1. Senior Backend Developer
    print("\nScenario 1: Senior Backend Developer")
    messages = [HumanMessage(content="Hey, I'm Alex. I've joined as a senior backend engineer. Excited to work on the API!")]
    state = {
        "messages": messages,
        "persona": "",
        "experience_level": "",
        "checklist": []
    }
    
    # We might need to run the graph multiple times depending on the loop
    # For now, let's just see what the first pass does
    result = app.invoke(state)
    print(f"Identified Persona: {result.get('persona')}")
    print(f"Experience Level: {result.get('experience_level')}")
    print(f"Generated Checklist: {result.get('checklist')}")

    # 2. Junior Frontend Developer
    print("\nScenario 2: Junior Frontend Developer")
    messages = [HumanMessage(content="Hi! I'm Sam, I'm a junior dev focusing on the UI.")]
    state = {
        "messages": messages,
        "persona": "",
        "experience_level": "",
        "checklist": []
    }
    result = app.invoke(state)
    print(f"Identified Persona: {result.get('persona')}")
    print(f"Experience Level: {result.get('experience_level')}")
    print(f"Generated Checklist: {result.get('checklist')}")

if __name__ == "__main__":
    if not os.getenv("OPENAI_API_KEY"):
        print("Please set OPENAI_API_KEY in your environment to run this test.")
    else:
        test_phase_2()
