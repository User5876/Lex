#!/usr/bin/env python3
"""
Quick test to verify backend is working.
Run: python test_backend.py
"""

import requests
import time
import sys

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    try:
        resp = requests.get(f"{BASE_URL}/api/health", timeout=5)
        if resp.status_code == 200:
            print("✅ Health check: OK")
            return True
    except requests.exceptions.ConnectionError:
        print("❌ Health check: Cannot connect to http://localhost:8000")
        print("   Make sure backend is running: .\\run_server.ps1")
        return False
    except Exception as e:
        print(f"❌ Health check failed: {e}")
        return False

def test_list_documents():
    """Test document list endpoint"""
    try:
        resp = requests.get(f"{BASE_URL}/api/documents", timeout=5)
        if resp.status_code == 200:
            data = resp.json()
            print(f"✅ List documents: OK ({len(data.get('documents', []))} documents)")
            return True
    except Exception as e:
        print(f"❌ List documents failed: {e}")
        return False

def test_settings():
    """Test settings endpoint"""
    try:
        resp = requests.get(f"{BASE_URL}/api/settings", timeout=5)
        if resp.status_code == 200:
            print("✅ Get settings: OK")
            return True
    except Exception as e:
        print(f"❌ Get settings failed: {e}")
        return False

if __name__ == "__main__":
    print("\n" + "="*50)
    print("Backend API Test")
    print("="*50 + "\n")
    
    print("Testing endpoints...\n")
    
    results = []
    results.append(("Health Check", test_health()))
    results.append(("List Documents", test_list_documents()))
    results.append(("Get Settings", test_settings()))
    
    print("\n" + "="*50)
    passed = sum(1 for _, r in results if r)
    total = len(results)
    print(f"Results: {passed}/{total} tests passed")
    print("="*50 + "\n")
    
    if passed == total:
        print("✅ Backend is working! You can now use the app.\n")
        sys.exit(0)
    else:
        print("❌ Some tests failed. Check the output above.\n")
        sys.exit(1)
