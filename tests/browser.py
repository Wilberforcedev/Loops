"""Compare the explorer with compiled Java output from the repository root."""
import os
from pathlib import Path
import subprocess

from playwright.sync_api import expect, sync_playwright

cases = [
    (1, 15, 'odd'), (5, -4, 'even'), (-4, 3, 'all'), (2, 2, 'odd'),
    (2147483647, 2147483647, 'even'), (-2147483647, -2147483648, 'even'),
]
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    page = browser.new_page()
    page.goto(Path('docs/index.html').resolve().as_uri())
    for width in [1280, 375, 320]:
        page.set_viewport_size({'width': width, 'height': 800})
        for start, end, mode in cases:
            page.fill('[name=start]', str(start))
            page.fill('[name=end]', str(end))
            page.click(f'label:has([value={mode}]) span')
            command = ['java', '-cp', 'out', 'loopjava.Loops', str(start), str(end), mode]
            expected = subprocess.check_output(command, text=True).splitlines()
            expect(page.locator('.tile')).to_have_text(expected)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.click('.link')
        expect(page.locator('.tile')).to_have_count(8)
        page.click('#step')
        page.click('#step')
        expect(page.locator('.tile')).to_have_text(['1', '3'])
        page.click('#run')
        expect(page.locator('.tile')).to_have_count(8)
        for value in ['', '3.5', '10001', '2147483648']:
            page.fill('[name=end]', value)
            expect(page.locator('#run')).to_be_disabled()
        page.click('.link')
        print('Passed at width', width)
    browser.close()
