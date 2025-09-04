# scripts/start.ps1
$root = Split-Path $PSScriptRoot -Parent

# 브리지 서버 실행 (src/socket.ts)
Start-Process powershell -ArgumentList @(
  "-NoExit",
  "-Command",
  "cd `"$root`"; bun src/socket.ts"
)

# MCP 서버 실행 (dist/server.js)
Start-Process powershell -ArgumentList @(
  "-NoExit",
  "-Command",
  "cd `"$root`"; bun dist/server.js"
)
