/*multi-agent-game-tester-poc/
├─ backend/
│  ├─ app/
│  │  ├─ main.py            # FastAPI app + routes
│  │  ├─ agents/
│  │  │  ├─ planner.py
│  │  │  ├─ ranker.py
│  │  │  ├─ orchestrator.py
│  │  │  ├─ executor.py
│  │  │  └─ analyzer.py
│  │  ├─ models.py          # Pydantic models (test-case schema, report schema)
│  │  ├─ storage.py         # artifact saving helpers
│  │  └─ config.py
│  ├─ requirements.txt
│  └─ Dockerfile
├─ frontend/
│  ├─ public/
│  └─ src/                 # minimal React app or plain HTML/JS
├─ artifacts/              # runtime: artifacts stored here (gitignored)
├─ reports/                # runtime: final reports here (gitignored)
├─ README.md
└─ demo_instructions.md */
