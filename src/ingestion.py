import os
from typing import List
from langchain_community.document_loaders import PyPDFLoader, TextLoader, DirectoryLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document

def load_documents(data_path: str) -> List[Document]:
    """
    Load PDFs and Markdown files and add metadata tags.
    """
    documents = []
    for root, dirs, files in os.walk(data_path):
        for file in files:
            file_path = os.path.join(root, file)
            role = "general"
            if "backend" in file.lower() or "backend" in root.lower():
                role = "backend"
            elif "frontend" in file.lower() or "frontend" in root.lower():
                role = "frontend"
            
            loader = None
            if file.endswith(".pdf"):
                loader = PyPDFLoader(file_path)
            elif file.endswith(".md"):
                loader = TextLoader(file_path, encoding="utf-8")
            
            if loader:
                loaded_docs = loader.load()
                for doc in loaded_docs:
                    doc.metadata["role"] = role
                documents.extend(loaded_docs)
    
    return documents

def chunk_documents(documents: List[Document], chunk_size: int = 1000, chunk_overlap: int = 100) -> List[Document]:
    """
    Split documents into smaller chunks.
    """
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=chunk_size, chunk_overlap=chunk_overlap)
    return text_splitter.split_documents(documents)

if __name__ == "__main__":
    # Placeholder for local testing
    print("Ingestion module ready.")
