from playwright.sync_api import sync_playwright
from pathlib import Path
import os, subprocess,time,socket,json,tempfile
from datetime import datetime, timezone
root=Path(__file__).resolve().parents[1]
rows=json.loads((root/'src/data/vps-deals.json').read_text())
count=len(rows)
artifacts=Path(os.environ.get('VPS_TEST_ARTIFACTS') or tempfile.mkdtemp(prefix='vps-browser-'))
artifacts.mkdir(parents=True,exist_ok=True)
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
server=subprocess.Popen(['python3','-m','http.server',str(port),'--bind','127.0.0.1','--directory',str(root/'dist')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 for _ in range(100):
  with socket.socket() as probe:
   if probe.connect_ex(('127.0.0.1',port))==0: break
  time.sleep(.1)
 else: raise RuntimeError('本地预览未启动')
 with sync_playwright() as p:
  path=os.environ.get('CHROMIUM_BIN');browser=p.chromium.launch(**({'executable_path':path} if path else {}),headless=True)
  page=browser.new_page(viewport={'width':1440,'height':1000},color_scheme='light'); errors=[];requests=[]
  page.on('pageerror',lambda err:errors.append(str(err)))
  page.on('request',lambda req:requests.append(req.url))
  page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(f'http://127.0.0.1:{port}/') else route.abort())
  base=f'http://127.0.0.1:{port}'
  page.goto(base+'/tools/vps-deals/');page.locator('#deal-count').wait_for()
  assert f'{count} / {count}' in page.locator('#deal-count').inner_text()
  page.locator('#deal-region').select_option('JP');assert f'{sum(r["region"]=="JP" for r in rows)} / {count}' in page.locator('#deal-count').inner_text(), page.locator('#deal-count').inner_text()
  page.locator('#deal-purpose').select_option('优化线路');assert f'{sum(r["region"]=="JP" and r["purpose"]=="优化线路" for r in rows)} / {count}' in page.locator('#deal-count').inner_text()
  page.locator('#deal-reset').click();assert f'{count} / {count}' in page.locator('#deal-count').inner_text()
  for stock in ['曾可购','缺货','待确认']:
   page.locator('#deal-stock').select_option(stock)
   expected=[r for r in rows if r['observedStock']==stock]
   assert page.locator('.deal-card:visible').count()==len(expected),stock
   assert page.locator('.deal-card:visible').evaluate_all('(cards)=>cards.map(c=>c.dataset.id)')==[r['id'] for r in expected],stock
   assert page.locator('#deal-empty').is_visible()==(len(expected)==0)
   if stock=='缺货' and any(r['id']=='dedione-cmin2-annual' and r['observedStock']=='缺货' for r in rows):
    assert page.locator('[data-id="dedione-cmin2-annual"]').is_visible()
   page.locator('#deal-region').select_option('JP')
   assert page.locator('.deal-card:visible').count()==sum(r['region']=='JP' for r in expected)
   page.locator('#deal-reset').click()
   assert page.locator('#deal-stock').input_value()==''
   assert page.locator('.deal-card:visible').count()==count
  # Route tags: match any by default, or require every selected exact tag.
  tags=['9929','CMIN2']
  for tag in tags:page.get_by_role('checkbox',name=tag,exact=True).check()
  assert page.locator('#deal-route-mode').input_value()=='any'
  any_rows=[r for r in rows if any(t in r['routeFamilies'] for t in tags)]
  all_rows=[r for r in rows if all(t in r['routeFamilies'] for t in tags)]
  visible_ids=lambda:page.locator('.deal-card:visible').evaluate_all('(cards)=>cards.map(c=>c.dataset.id)')
  assert visible_ids()==[r['id'] for r in any_rows]
  page.locator('#deal-route-mode').select_option('all')
  assert visible_ids()==[r['id'] for r in all_rows]
  page.locator('#deal-stock').select_option('曾可购');page.locator('#deal-region').select_option('US')
  assert visible_ids()==[r['id'] for r in all_rows if r['observedStock']=='曾可购' and r['region']=='US']
  page.locator('#deal-reset').click()
  assert page.locator('#deal-route-mode').input_value()=='any' and page.locator('#deal-routes input:checked').count()==0
  assert len(visible_ids())==count
  # Exact membership: CMI must not match CMIN2.
  page.get_by_role('checkbox',name='CMI',exact=True).check()
  assert visible_ids()==[r['id'] for r in rows if 'CMI' in r['routeFamilies']]
  page.get_by_role('checkbox',name='普通国际',exact=True).check()
  page.locator('#deal-route-mode').select_option('all')
  assert visible_ids()==[r['id'] for r in rows if all(t in r['routeFamilies'] for t in ['CMI','普通国际'])]
  assert page.locator('#deal-empty').is_visible()==(len(visible_ids())==0)
  page.locator('#deal-reset').click()
  page.locator('#deal-currency').select_option('CNY');page.locator('#deal-budget').fill('25');assert page.locator('.deal-card:visible').count()==sum(r['currency']=='CNY' and r['price']<=25 for r in rows),page.locator('.deal-card:visible').count()
  page.locator('#deal-reset').click()
  for i in range(3):page.locator('.deal-card .deal-add').nth(i).click()
  page.locator('#deal-stock').select_option('待确认');assert page.locator('#compare-count').inner_text()=='3 / 3';page.locator('#deal-reset').click()
  page.get_by_role('checkbox',name='9929',exact=True).check();assert page.locator('#compare-count').inner_text()=='3 / 3';page.locator('#deal-reset').click()
  assert page.locator('#compare-count').inner_text()=='3 / 3';assert page.locator('.deal-card .deal-add').nth(3).is_disabled();page.locator('.deal-card .compare-jump').first.click();assert page.evaluate('location.hash')=='#compare-panel'
  page.locator('#deal-compare button').first.click();assert page.locator('#compare-count').inner_text()=='2 / 3'
  page.locator('#compare-clear').click();assert page.locator('#deal-compare article').count()==0
  page.locator('#deal-region').select_option('TW');assert f'{sum(r["region"]=="TW" for r in rows)} / {count}' in page.locator('#deal-count').inner_text()
  page.locator('#deal-reset').click()
  page.goto(base+'/tools/vps-calculator/')
  assert '567.00' in page.locator('#traffic-result').inner_text(),page.locator('#traffic-result').inner_text()
  page.locator('#traffic-mode').select_option('out');assert '540.00' in page.locator('#traffic-result').inner_text()
  page.locator('#traffic-mode').select_option('in');assert '27.00' in page.locator('#traffic-result').inner_text()
  page.locator('#calc-horizon').select_option('24'); assert '续费待确认' in page.locator('#a-result').inner_text()
  page.locator('#a-renewal').fill('29.99'); assert '59.98' in page.locator('#a-result').inner_text()
  page.locator('#b-renewal').fill('24.99');assert '方案 A' in page.locator('#cost-difference').inner_text()
  page.locator('#traffic-hours').fill('25'); assert '请填写有效数值' in page.locator('#traffic-result').inner_text()
  page.goto(base+'/tools/looking-glass/');page.locator('#lg-region').select_option('日本');assert '4 / 8' in page.locator('#lg-count').inner_text()
  page.locator('#lg-query').fill('IIJ');assert '2 / 8' in page.locator('#lg-count').inner_text()
  assert not [u for u in requests if not u.startswith(base+'/')],requests
  for width in [390,768,1440]:
   page.set_viewport_size({'width':width,'height':900})
   for route in ['/tools/','/tools/vps-deals/','/tools/vps-calculator/','/tools/looking-glass/','/posts/vps-deals-archive/']:
    page.goto(base+route)
    if route=='/tools/vps-deals/':
     page.get_by_role('checkbox',name='9929',exact=True).check()
     page.get_by_role('checkbox',name='CMIN2',exact=True).check()
     page.locator('#deal-route-mode').select_option('all')
     assert page.locator('.deal-card:visible').count()==len(all_rows)
     assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
     if width in [390,1440]:page.locator('#deal-routes').screenshot(path=str(artifacts/f'route-filter-{width}.png'))
     page.locator('#deal-reset').click()
     for i in range(3):page.locator('.deal-card .deal-add').nth(i).click()
     page.locator('.deal-card .compare-jump').first.click();page.locator('#compare-panel').scroll_into_view_if_needed()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,route,page.evaluate('document.documentElement.scrollWidth'))
    if route in ['/tools/vps-calculator/','/tools/vps-deals/'] and width in [390,1440]:
     page.screenshot(path=str(artifacts/f'{route.split(chr(47))[2]}-{width}.png'),full_page=False)
  assert not errors,errors
  page.goto(base+'/tools/vps-calculator/');page.locator('#theme-toggle').click();assert page.locator('html').get_attribute('data-theme')=='dark';page.wait_for_function("getComputedStyle(document.body).backgroundColor === 'rgb(20, 19, 17)'");page.screenshot(path=str(artifacts/'calculator-dark.png'))

  # A far-future civil date must turn every archived record into a historical baseline.
  page.clock.install(time=datetime(2035,1,1,tzinfo=timezone.utc))
  page.goto(base+'/tools/vps-deals/')
  assert page.locator('.deal-card.vps-old').count()==count
  assert '已超期' in page.locator('.age-badge').first.inner_text()
  browser.close()

 print('PASS: filters (including stock and route ANY/ALL, exact CMI, reset/combined filtering), budget, three-item compare (limit/remove/clear), calculator renewal and traffic modes, region/route search, no external requests on three private tools, 390/768/1440 widths, dark theme, zero page errors.')
finally:
 server.terminate();server.wait(timeout=10)
