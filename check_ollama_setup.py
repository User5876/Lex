#!/usr/bin/env python3
"""
Ollama PDF Integration Setup and Verification Script
Helps verify Ollama and dependencies are properly installed
"""

import sys
import subprocess
import requests
import platform
import os
from pathlib import Path


def print_header(text):
    """Print a formatted header"""
    print("\n" + "=" * 60)
    print(f"  {text}")
    print("=" * 60)


def print_success(text):
    """Print success message"""
    print(f"✅ {text}")


def print_error(text):
    """Print error message"""
    print(f"❌ {text}")


def print_warning(text):
    """Print warning message"""
    print(f"⚠️  {text}")


def print_info(text):
    """Print info message"""
    print(f"ℹ️  {text}")


def check_python():
    """Check Python version"""
    print_header("Checking Python Installation")
    
    version = sys.version_info
    print(f"Python {version.major}.{version.minor}.{version.micro}")
    
    if version.major >= 3 and version.minor >= 8:
        print_success(f"Python {version.major}.{version.minor} (OK)")
        return True
    else:
        print_error(f"Python {version.major}.{version.minor} - Need 3.8+")
        return False


def check_ollama():
    """Check if Ollama is running"""
    print_header("Checking Ollama Service")
    
    try:
        response = requests.get("http://localhost:11434/api/tags", timeout=5)
        if response.status_code == 200:
            data = response.json()
            models = data.get("models", [])
            
            if models:
                print_success("Ollama is running")
                print_info(f"Available models: {len(models)}")
                for model in models:
                    print(f"  - {model.get('name', 'unknown')}")
                return True
            else:
                print_warning("Ollama is running but no models found")
                print_info("Pull a model with: ollama pull llama2")
                return False
        else:
            print_error(f"Ollama responded with status {response.status_code}")
            return False
            
    except requests.exceptions.ConnectionError:
        print_error("Cannot connect to Ollama")
        print_info(f"Ollama should be running on http://localhost:11434")
        
        if platform.system() == "Windows":
            print_info("Windows: Start Ollama from Application menu or system tray")
        elif platform.system() == "Darwin":
            print_info("macOS: Start Ollama from Applications")
        else:
            print_info("Linux: Run: ollama serve")
        
        return False
    except Exception as e:
        print_error(f"Error checking Ollama: {e}")
        return False


def check_python_packages():
    """Check required Python packages"""
    print_header("Checking Python Packages")
    
    required = [
        'fastapi',
        'uvicorn',
        'requests',
        'PyPDF2',
        'ollama',
        'pytesseract',
        'pdf2image',
        'numpy',
        'scikit-learn',
    ]
    
    missing = []
    found = []
    
    for package in required:
        try:
            __import__(package)
            found.append(package)
            print_success(f"{package}")
        except ImportError:
            missing.append(package)
            print_error(f"{package}")
    
    print_info(f"\nInstalled: {len(found)}/{len(required)}")
    
    if missing:
        print_warning(f"Missing: {', '.join(missing)}")
        print_info("Install with: pip install -r server/requirements.txt")
        return False
    
    return True


def check_backend():
    """Check if backend is running"""
    print_header("Checking Backend Server")
    
    try:
        response = requests.get("http://localhost:8000/api/health", timeout=5)
        if response.status_code == 200:
            print_success("Backend is running on http://localhost:8000")
            return True
        else:
            print_error(f"Backend responded with status {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print_warning("Backend is not running")
        print_info("Start with: python -m uvicorn server.main:app --reload --port 8000")
        return False
    except Exception as e:
        print_error(f"Error checking backend: {e}")
        return False


def check_storage():
    """Check storage and disk space"""
    print_header("Checking Storage")
    
    server_path = Path("server/storage")
    
    if server_path.exists():
        print_success(f"Storage directory exists: {server_path.absolute()}")
    else:
        print_warning(f"Storage directory not found: {server_path.absolute()}")
        print_info("It will be created when backend starts")
    
    # Check disk space
    import shutil
    try:
        stat = shutil.disk_usage("/")
        free_gb = stat.free / (1024**3)
        
        print_info(f"Free disk space: {free_gb:.1f} GB")
        
        if free_gb < 10:
            print_warning("Less than 10GB free - models may not download properly")
            return False
        else:
            print_success("Sufficient disk space for models")
            return True
            
    except Exception as e:
        print_warning(f"Could not check disk space: {e}")
        return True


def check_architecture():
    """Check system architecture"""
    print_header("Checking System")
    
    print_info(f"Platform: {platform.system()} {platform.release()}")
    print_info(f"Architecture: {platform.machine()}")
    print_info(f"Processor: {platform.processor() or 'Unknown'}")
    
    # GPU info
    try:
        result = subprocess.run(
            ["nvidia-smi", "--list-gpus"],
            capture_output=True,
            text=True,
            timeout=5
        )
        if result.returncode == 0:
            gpus = result.stdout.strip().split('\n')
            print_success(f"GPU detected: {len(gpus)} NVIDIA GPU(s)")
            for gpu in gpus:
                print_info(f"  {gpu}")
        else:
            print_info("No NVIDIA GPU detected (CPU mode)")
    except:
        print_info("No NVIDIA GPU detected (CPU mode)")
    
    return True


def print_summary(results):
    """Print summary of checks"""
    print_header("Summary")
    
    checks = [
        ("Python Version", results.get('python', False)),
        ("Python Packages", results.get('packages', False)),
        ("Ollama Service", results.get('ollama', False)),
        ("Backend Server", results.get('backend', False)),
        ("Storage", results.get('storage', False)),
    ]
    
    passed = sum(1 for _, result in checks if result)
    total = len(checks)
    
    for check_name, result in checks:
        status = "✅" if result else "❌"
        print(f"{status} {check_name}")
    
    print(f"\nPassed: {passed}/{total}")
    
    if passed == total:
        print_success("\n🎉 All systems ready! You can start uploading PDFs.")
    else:
        print_warning("\n⚠️  Some systems need attention.")
        print_info("\nNext steps:")
        
        if not results.get('ollama', False):
            print("1. Install Ollama: https://ollama.ai")
            print("2. Pull a model: ollama pull llama2")
            print("3. Start Ollama: ollama serve")
        
        if not results.get('packages', False):
            print("4. Install dependencies: pip install -r server/requirements.txt")
        
        if not results.get('backend', False):
            print("5. Start backend: python -m uvicorn server.main:app --reload --port 8000")


def main():
    """Run all checks"""
    print("\n" + "🔍 " * 20)
    print("Ollama PDF Integration Verification")
    print("🔍 " * 20 + "\n")
    
    results = {
        'python': check_python(),
        'packages': check_python_packages(),
        'ollama': check_ollama(),
        'storage': check_storage(),
        'architecture': check_architecture(),
        'backend': check_backend(),
    }
    
    print_summary(results)
    
    return 0 if results.get('ollama', False) and results.get('packages', False) else 1


if __name__ == "__main__":
    sys.exit(main())
