{
  "run_id": "run_20250925_001",
  "target": "https://play.ezygamers.com/",
  "plan": {
    "total_candidates": 24,
    "top_selected": ["tc_005","tc_012",..., "tc_014"]
  },
  "results": [
    {
      "testcase_id":"tc_005",
      "verdict":"FAIL",
      "evidence": {
        "screenshots": ["artifacts/run_.../tc_005/step_3.png"],
        "dom_snapshots": ["..."],
        "console_log": "artifacts/.. /console.log",
        "network_har": "artifacts/.../network.har"
      },
      "reproducibility": {
        "repeat_runs": 2,
        "consistent": false,
        "note": "Different result in webkit vs chromium"
      },
      "triage":"Possible UI selector break; caused assertion mismatch"
    }, ... ],
  "summary": {"passed":7,"failed":3,"skipped":0}
}
