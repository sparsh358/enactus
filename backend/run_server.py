#!/usr/bin/env python
"""Simple script to run the FastAPI server with proper startup logging"""
import sys
import os

# Add current directory to path
sys.path.insert(0, os.path.dirname(__file__))

print("=" * 60)
print("Starting Enactus Contact Form Backend Server")
print("=" * 60)

try:
    print("\n[1] Loading environment...")
    from dotenv import load_dotenv
    from pathlib import Path
    ROOT_DIR = Path(__file__).parent
    load_dotenv(ROOT_DIR / '.env')
    print("    ✓ Environment loaded")
    
    print("\n[2] Checking MongoDB connection...")
    mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
    print(f"    MongoDB URL: {mongo_url}")
    
    print("\n[3] Importing FastAPI app...")
    from server import app
    print("    ✓ FastAPI app imported successfully")
    
    print("\n[4] Starting server...")
    print("    Server will be available at: http://localhost:8000")
    print("    API endpoint: http://localhost:8000/api/")
    print("    Contact endpoint: http://localhost:8000/api/contact")
    print("\n" + "=" * 60)
    print("Press CTRL+C to stop the server")
    print("=" * 60 + "\n")
    
    import uvicorn
    uvicorn.run(
        app,
        host="127.0.0.1",
        port=8000,
        log_level="info"
    )
    
except Exception as e:
    print(f"\n❌ ERROR: {type(e).__name__}: {str(e)}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
