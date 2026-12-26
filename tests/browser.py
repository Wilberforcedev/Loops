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
        page.click('#back')
        expect(page.locator('#last')).to_have_text('13')
        expect(page.locator('#sum')).to_have_text('49')
        page.locator('#position').press('Home')
        expect(page.locator('#back')).to_be_disabled()
        expect(page.locator('#sum')).to_have_text('0')
        page.select_option('#speed', '1600')
        page.click('#play')
        expect(page.locator('#play')).to_have_text('Pause')
        page.click('#play')
        expect(page.locator('#play')).to_have_text('Play')
        expect(page.locator('.tile')).to_have_count(1)
        page.select_option('#speed', '200')
        page.click('#play')
        expect(page.locator('#play')).to_have_text('Play')
        expect(page.locator('#sum')).to_have_text('64')
        page.click('#play')
        page.fill('[name=end]', 'bad')
        expect(page.locator('#play')).to_be_disabled()
        expect(page.locator('.tile')).to_have_count(0)
        page.fill('[name=end]', '-5')
        page.select_option('#syntax', 'while')
        expect(page.locator('#code')).to_contain_text('while (y >= -5L)')
        expect(page.locator('#sum')).to_have_text('-8')
        page.click('.link')
        expect(page.locator('#syntax')).to_have_value('for')
        print('Passed at width', width)
    browser.close()
