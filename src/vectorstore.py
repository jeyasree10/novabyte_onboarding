import os
from typing import List
import chromadb
from chromadb.utils import embedding_functions
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_core.documents import Document
from dotenv import load_dotenv

load_dotenv()

def get_vectorstore(collection_name: str = "onboarding_docs"):
    """
    Initialize or get the ChromaDB vector store.
    """
    github_token = os.environ.get("GITHUB_TOKEN") or os.environ.get("OPENAI_API_KEYAI")
    
    if github_token and github_token.startswith("github_pat"):
        embeddings = OpenAIEmbeddings(
            api_key=github_token,
            base_url="https://models.inference.ai.azure.com",
            model="text-embedding-3-small"
        )
    else:
        embeddings = OpenAIEmbeddings() # Assumes OPENAI_API_KEY is in .env
    
    vector_db = Chroma(
        collection_name=collection_name,
        embedding_function=embeddings,
        persist_directory="./chroma_db"
    )
    return vector_db

def add_to_vectorstore(vectorstore: Chroma, documents: List[Document]):
    """
    Add documents to the vector store.
    """
    vectorstore.add_documents(documents)

if __name__ == "__main__":
    print("Vector Store module ready.")
