from langchain_core.messages import HumanMessage
from graph import app
import os
from dotenv import load_dotenv

load_dotenv()

def test_phase_3():
    print("--- Testing Phase 3: Tool Integration & Verification ---")
    
    print("\nScenario: Senior Backend Developer")
    messages = [HumanMessage(content="I'm Alex, a senior backend engineer.")]
    state = {
        "messages": messages,
        "persona": "",
        "experience_level": "",
        "checklist": [],
        "verification_results": {}
    }
    
    # Run the graph
    # Node sequence: START -> introduction -> generate_checklist -> verification -> END
    result = app.invoke(state)
    
    print(f"Identified Persona: {result.get('persona')}")
    print(f"Experience Level: {result.get('experience_level')}")
    print("\nGenerated Checklist:")
    for item in result.get('checklist', []):
        print(f"  - {item}")
        
    print("\nVerification Results (Simulated Tools):")
    for tool, status in result.get('verification_results', {}).items():
        print(f"  {tool}: {status}")

if __name__ == "__main__":
    if not os.getenv("OPENAI_API_KEY"):
        print("Please set OPENAI_API_KEY in your environment to run this test.")
    else:
        test_phase_3()
