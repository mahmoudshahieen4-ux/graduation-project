@echo off
start "node" "dist/server.cjs"
timeout /t 3 > nul
curl -s http://localhost:5000/api/health