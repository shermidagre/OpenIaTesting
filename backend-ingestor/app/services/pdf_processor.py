from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter

class PDFProcessor:
    def __init__(self, chunk_size=1000, chunk_overlap=200):
        self.splitter = RecursiveCharacterTextSplitter(chunk_size=chunk_size, chunk_overlap=chunk_overlap)
    def process(self, file_path, metadata_base):
        loader = PyPDFLoader(file_path)
        pages = loader.load()
        for page in pages: page.metadata.update(metadata_base)
        return self.splitter.split_documents(pages)
