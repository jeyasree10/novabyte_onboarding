import shutil
import os
import subprocess
from fastmcp import FastMCP

# Initialize FastMCP server
mcp = FastMCP("NovaByte Verification Server")

@mcp.tool()
def verify_tool(tool_name: str) -> str:
    """Verifies if a specific CLI tool is installed and accessible."""
    path = shutil.which(tool_name)
    if path:
        try:
            # Try to get the version to be sure
            version = subprocess.check_output([tool_name, "--version"], stderr=subprocess.STDOUT, text=True).split('\n')[0]
            return f"✅ {tool_name} is installed at {path}. Version: {version}"
        except Exception:
            return f"✅ {tool_name} is installed at {path}."
    return f"❌ {tool_name} is not found in your PATH."

@mcp.tool()
def check_directory(path: str) -> str:
    """Checks if a directory exists at the given path."""
    abs_path = os.path.abspath(path)
    if os.path.isdir(abs_path):
        return f"✅ Directory found at {abs_path}."
    return f"❌ Directory NOT found at {abs_path}."

@mcp.tool()
def run_local_test(command: str, cwd: str = ".") -> str:
    """Runs a local command to verify if a build or test passes."""
    try:
        result = subprocess.run(command, shell=True, capture_output=True, text=True, cwd=cwd, timeout=30)
        if result.returncode == 0:
            return f"✅ Command '{command}' passed!\nOutput:\n{result.stdout}"
        else:
            return f"❌ Command '{command}' failed with exit code {result.returncode}.\nError:\n{result.stderr}"
    except Exception as e:
        return f"❌ Error running command: {str(e)}"

if __name__ == "__main__":
    mcp.run()
