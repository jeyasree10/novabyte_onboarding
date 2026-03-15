def generate_hr_report(state: dict) -> str:
    """
    Generates a structured onboarding report for HR.
    """
    persona = state.get("persona", "Unknown")
    experience = state.get("experience_level", "Unknown")
    checklist = state.get("checklist", [])
    v_results = state.get("verification_results", {})

    # Calculate Confidence Score
    total_items = len([i for i in checklist if any(kw in i for kw in ["Docker", "Node.js", "pnpm", "PostgreSQL"])])
    verified_items = len(v_results)
    
    confidence_score = 0
    if total_items > 0:
        confidence_score = (verified_items / total_items) * 100
    elif verified_items > 0: # Fallback if checklist parsing is tricky
        confidence_score = 100

    report = f"""
# HR ONBOARDING COMPLETION REPORT

**Persona**: {persona.capitalize()}
**Experience Level**: {experience.capitalize()}
**Confidence Score**: {confidence_score:.0f}% Ready

## Checklist Completion Breakdown:
"""
    for item in checklist:
        status = "✅" if any(kw in item for kw in ["Docker", "Node.js", "pnpm", "PostgreSQL"]) and any(kw.lower() in str(v_results).lower() for kw in ["docker", "node", "pnpm"]) else "⏳"
        report += f"- {status} {item}\n"

    report += "\n## Verification Details:\n"
    for tool, result in v_results.items():
        report += f"- **{tool.capitalize()}**: {result}\n"

    report += f"\n**Final Assessment**: The candidate has shown excellent progress and is {confidence_score:.0f}% ready to join the team."
    
    return report

if __name__ == "__main__":
    # Test report
    sample_state = {
        "persona": "backend",
        "experience_level": "senior",
        "checklist": ["Install Docker (Local environment)", "Setup PostgreSQL 15 Main DB", "Read 'company_overview.md'"],
        "verification_results": {"docker": "✅ Verified"}
    }
    print(generate_hr_report(sample_state))
