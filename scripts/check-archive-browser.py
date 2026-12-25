"""Local browser regression for the compact navigation and archive tags."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os, socket, subprocess, tempfile, time

root = Path(__file__).resolve().parents[1]
artifacts = Path(os.environ.get('ARCHIVE_TEST_ARTIFACTS') or tempfile.mkdtemp(prefix='archive-browser-'))
artifacts.mkdir(parents=True, exist_ok=True)
with socket.socket() as sock:
    sock.bind(('127.0.0.1', 0))
    port = sock.getsockname()[1]
base = f'http://127.0.0.1:{port}'
server = subprocess.Popen(['python3', '-m', 'http.server', str(port), '--bind', '127.0.0.1', '--directory', str(root/'dist')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(100):
        with socket.socket() as probe:
            if probe.connect_ex(('127.0.0.1', port)) == 0:
                break
        time.sleep(.1)
    else:
        raise RuntimeError('本地预览未启动')
    with sync_playwright() as p:
        path = os.environ.get('CHROMIUM_BIN')
        browser = p.chromium.launch(**({'executable_path':path} if path else {}), headless=True)
        for width in [390, 768, 1440]:
            page = browser.new_page(viewport={'width':width, 'height':1000}, color_scheme='light')
            errors = []
            page.on('pageerror', lambda err: errors.append(str(err)))
            page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(base+'/') else route.abort())
            for route in ['/', '/about/', '/posts/', '/columns/', '/columns/network/', '/tags/', '/tags/VPS/', '/search/', '/posts/agent-skills-guide/', '/tools/vps-deals/']:
                page.goto(base+route)
                assert [s.strip() for s in page.get_by_role('navigation',name='主导航').get_by_role('link').all_text_contents()] == ['首页','文章','关于'], route
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width,route)
                if route in ['/', '/columns/', '/tags/']:
                    page.screenshot(path=str(artifacts/f"{route.strip('/') or 'home'}-{width}.png"))
            page.goto(base+'/tags/')
            query = page.get_by_role('searchbox', name='查找标签')
            cards = page.locator('.tag-card:visible')
            total = cards.count()
            query.fill('# vPs')
            assert 0 < cards.count() < total
            assert page.locator('.tag-card[href="/tags/VPS/"]').is_visible()
            query.fill('英语')
            assert page.locator('.tag-card[data-tag="英语"]').is_visible()
            query.fill('不存在的测试标签XYZ')
            assert cards.count() == 0 and '没有匹配' in page.locator('#tag-status').inner_text()
            query.fill('')
            assert cards.count() == total
            page.goto(base+'/posts/')
            rows = page.locator('#archive-post-list .post-row')
            all_rows = rows.evaluate_all("(rows)=>rows.map(r=>({column:r.dataset.postColumn,tags:r.dataset.tags.split(',').filter(Boolean),title:r.dataset.title,desc:r.dataset.desc}))")
            details = page.locator('#archive-tags')
            summary = details.locator('summary')
            assert details.get_attribute('open') is None
            assert page.locator('.portal-tags').get_attribute('open') is None
            assert page.locator('#archive-tag-summary').inner_text() == f"全部 · {len({tag for row in all_rows for tag in row['tags']})} 个标签"
            assert rows.evaluate_all("(rows)=>rows.every(r=>r.querySelectorAll('.archive-row-tags .tag:not(.archive-more-tags)').length <= 3)")
            if width <= 860:
                page.locator('.portal-menu-toggle').click()
            page.locator('[data-filter-column="network"]').click()
            assert details.get_attribute('open') is None
            expected = [row for row in all_rows if row['column']=='network']
            assert page.locator('#archive-post-list .post-row:visible').count()==len(expected)
            assert page.locator('#archive-tag-summary').inner_text() == f"全部 · {len({tag for row in expected for tag in row['tags']})} 个标签"
            if width<=860:
                assert page.locator('.portal-menu').get_attribute('open') is None
            page.screenshot(path=str(artifacts/f'archive-compact-{width}.png'))
            summary.focus()
            summary.press('Space')
            assert details.get_attribute('open') is not None
            visible_tags = details.locator('button[data-filter-tag]:visible').evaluate_all("(buttons)=>buttons.map(b=>b.dataset.filterTag)")
            assert set(visible_tags) == {'all'} | {tag for row in expected for tag in row['tags']}
            tag = 'VPS'
            assert tag in visible_tags
            details.locator('[data-filter-tag="VPS"]').click()
            assert details.get_attribute('open') is None
            assert page.locator('#archive-tag-summary').inner_text() == f"# VPS ({sum(tag in r['tags'] for r in expected)})"
            assert page.locator('#archive-post-list .post-row:visible').count() == sum(tag in row['tags'] for row in expected)
            matches = page.locator('#archive-post-list .post-row:visible')
            assert int(page.locator('[data-filter-month="all"] span').inner_text()) == matches.count()
            assert int(page.locator('#timeline-count').inner_text()) == matches.count()
            page.locator('.archive-timeline summary').click()
            hrefs = '(links) => links.map(a => a.href)'
            assert page.locator('.archive-month-list a:visible').evaluate_all(hrefs) == matches.evaluate_all(hrefs)
            page.locator('#post-search-input').fill('不存在的测试关键词XYZ')
            assert page.locator('.archive-timeline').is_hidden()
            assert page.locator('#archive-empty').is_visible()
            page.locator('#archive-reset-btn').click()
            assert details.get_attribute('open') is None
            assert page.locator('#archive-post-list .post-row:visible').count()==len(all_rows)
            assert int(page.locator('#timeline-count').inner_text()) == len(all_rows)
            assert '全部 ·' in page.locator('#archive-tag-summary').inner_text()
            page.goto(base+'/posts/#column-technology')
            assert page.locator('#archive-post-list .post-row:visible').count()==sum(r['column']=='technology' for r in all_rows)
            assert details.get_attribute('open') is None
            summary.click()
            page.screenshot(path=str(artifacts/f'archive-expanded-{width}.png'))
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.locator('#theme-toggle').click()
            assert page.locator('html').get_attribute('data-theme')=='dark'
            page.wait_for_function("getComputedStyle(document.body).backgroundColor === 'rgb(20, 19, 17)'")
            page.screenshot(path=str(artifacts/f'archive-dark-{width}.png'))
            for route in ['/', '/columns/', '/tags/', '/tags/VPS/', '/columns/network/']:
                page.goto(base+route)
                assert page.locator('html').get_attribute('data-theme') == 'dark'
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width,route)
            assert not errors, errors
            page.close()
        browser.close()
    print('PASS: 3 navigation tabs, retained tag URLs, category-specific tags, collapse/selection/keyboard, compact row tags, category hash and search/reset, 390/768/1440 no horizontal overflow, dark mode.')
finally:
    server.terminate()
    server.wait(timeout=10)
