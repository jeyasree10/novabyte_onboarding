import os
from ingestion import load_documents, chunk_documents
from vectorstore import get_vectorstore, add_to_vectorstore

def main():
    DATA_PATH = "./data"
    
    if not os.path.exists(DATA_PATH):
        os.makedirs(DATA_PATH)
        print(f"Created {DATA_PATH} directory. Please add some PDFs or Markdown files.")
        return

    print(f"Loading documents from {DATA_PATH}...")
    docs = load_documents(DATA_PATH)
    
    if not docs:
        print("No documents found.")
        return

    print(f"Chunking {len(docs)} documents...")
    chunks = chunk_documents(docs)
    
    print(f"Adding {len(chunks)} chunks to vector store...")
    vectorstore = get_vectorstore()
    add_to_vectorstore(vectorstore, chunks)
    
    print("Ingestion complete!")

if __name__ == "__main__":
    main()
