#!/usr/bin/env python3
"""
ERAS Dashboard – Python Dev Helper
===================================
This script is a convenience wrapper. The actual frontend is served by Vite.

Usage:
    python server.py          → prints setup instructions
    python server.py install  → runs `npm install`
    python server.py dev      → runs `npm run dev` (Vite dev server)
    python server.py build    → runs `npm run build`
    python server.py preview  → runs `npm run preview`
"""

import subprocess
import sys
import os
import shutil

ROOT = os.path.dirname(os.path.abspath(__file__))


def run(cmd: list[str]) -> None:
    print(f"\n▶  {' '.join(cmd)}\n")
    result = subprocess.run(cmd, cwd=ROOT)
    sys.exit(result.returncode)


def check_node() -> None:
    if not shutil.which("node"):
        print("❌  Node.js not found. Install it from https://nodejs.org/")
        sys.exit(1)
    if not shutil.which("npm"):
        print("❌  npm not found. It usually ships with Node.js.")
        sys.exit(1)

    node_ver = subprocess.check_output(["node", "--version"]).decode().strip()
    npm_ver = subprocess.check_output(["npm", "--version"]).decode().strip()
    print(f"✅  Node {node_ver}  |  npm {npm_ver}")


def instructions() -> None:
    print("""
╔══════════════════════════════════════════════════════════╗
║           ERAS Clinical Dashboard – Dev Setup            ║
╚══════════════════════════════════════════════════════════╝

Prerequisites
─────────────
  • Node.js ≥ 18   https://nodejs.org/
  • Python ≥ 3.10  (you already have it)

Quick start
───────────
  python server.py install   # install npm dependencies
  python server.py dev       # start Vite dev server → http://localhost:5173

Other commands
──────────────
  python server.py build     # production build  → dist/
  python server.py preview   # preview the build → http://localhost:4173

Or use npm directly:
  npm install
  npm run dev
""")


def main() -> None:
    command = sys.argv[1] if len(sys.argv) > 1 else "help"

    if command == "install":
        check_node()
        run(["npm", "install"])

    elif command == "dev":
        check_node()
        if not os.path.isdir(os.path.join(ROOT, "node_modules")):
            print("⚠️  node_modules not found. Running npm install first…\n")
            subprocess.run(["npm", "install"], cwd=ROOT, check=True)
        run(["npm", "run", "dev"])

    elif command == "build":
        check_node()
        run(["npm", "run", "build"])

    elif command == "preview":
        check_node()
        run(["npm", "run", "preview"])

    else:
        instructions()


if __name__ == "__main__":
    main()
