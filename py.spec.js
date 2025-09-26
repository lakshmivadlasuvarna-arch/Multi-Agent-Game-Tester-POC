/* from playwright.sync_api import sync_playwright

def run_testcase(testcase, run_id):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()
        # set up console capture, network capture...
        for i, step in enumerate(testcase['steps']):
            if step['action']=='goto': page.goto(step['value'])
            elif step['action']=='click': page.click(step['selector'])
            elif step['action']=='type': page.fill(step['selector'], step['value'])
            elif step['action']=='assert_text':
                text = page.inner_text(step['selector'])
                assert step['value'] in text
            # capture screenshot and dom
            page.screenshot(path=..., full_page=True)
            content = page.content()
            save(content, ...)
        # close */
        # Multi-Agent Game Tester - POC

/* ## Quick start (local)
1. Clone repo
2. Create virtual env: python -m venv .venv && source .venv/bin/activate
3. pip install -r backend/requirements.txt
4. Install Playwright browsers: python -m playwright install
5. Set env: export OPENAI_API_KEY="sk-..."
6. Start backend: uvicorn backend.app.main:app --reload
7. Open frontend at http://localhost:3000 (or open frontend/index.html)
8. Click Generate Plan -> Run Top 10 -> View Report

## Demo video
See demo.mp4 (in repo) showing plan gen, run, and report.
*/
