"""
SmartBuy AI - Frontend Development Server
Serves the SmartBuy AI Single Page Application on http://localhost:3000
with proper CORS headers and MIME types.
"""

import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 3000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class SmartBuyHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enable CORS for local testing
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

def main():
    os.chdir(DIRECTORY)
    with socketserver.TCPServer(("", PORT), SmartBuyHandler) as httpd:
        url = f"http://localhost:{PORT}"
        print("=" * 60)
        print(f"⚡ SmartBuy AI Frontend Server running at: {url}")
        print("=" * 60)
        print("• Connected to FastAPI backend target: http://127.0.0.1:8000")
        print("• Automatic Mock Fallback: ENABLED")
        print("• Dual Suite: Buyer Intelligence + MSME Seller Command")
        print("• Press Ctrl+C to stop.")
        print("=" * 60)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")
            httpd.server_close()

if __name__ == "__main__":
    main()
