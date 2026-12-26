"""Browser acceptance checks for the PhysicalGuard Studio prototype.
Usage: serve this folder, then: python3 tests/acceptance.py http://127.0.0.1:8000/
Needs: pip install playwright, playwright install chromium"""
import sys, json, re
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8000/'
R = {}
def ok(i, c, note=''):
    R.setdefault(i, []).append((bool(c), note)); print(('pass ' if c else 'FAIL ') + i + ' ' + note, flush=True)
LAST = []
def fresh(b, w=1280, h=800, mode='#explore', **k):
    while LAST:
        try: LAST.pop().close()
        except Exception: pass
    c = b.new_context(viewport={'width': w, 'height': h}, **k); LAST.append(c); g = c.new_page(); g.set_default_timeout(9000); g.errs = []; g.reqs = []
    g.on('pageerror', lambda e: g.errs.append(str(e))); g.on('request', lambda r: g.reqs.append(r.url)); g.goto(URL + 'index.html'); g.wait_for_selector('#launch'); g.click(mode); g.wait_for_selector('#main'); return g
def do(g, *a):
    g.evaluate("f=>{PG.debug.A[f[0]](f[1]);PG.debug.touch()}", [a[0], a[1] if len(a) > 1 else '']); g.wait_for_timeout(160)
J = lambda g, s: g.evaluate(s)
def ff(g, n): g.evaluate("n=>{for(let i=0;i<n*30;i++)PG.tickOps(1/30);PG.debug.touch()}", n); g.wait_for_timeout(200)
def runp(g, p): do(g, 'preset', p); g.click('#labRun'); g.wait_for_timeout(200); g.click('text=Skip to result'); g.wait_for_timeout(300)
def approve(g, c='v2'): do(g, 'review', c); g.click('#approveBtn'); g.check('#ack'); g.click('#approveOk'); g.wait_for_timeout(250)
def to_eligible(g): do(g, 'fork', 'stay'); runp(g, 'upgrade'); do(g, 'bind'); runp(g, 'required')
pp = lambda g, c='v2': J(g, f"JSON.parse(PG.passportJSON(PG.passport('{c}').id))")
st = lambda g, c='v2': J(g, f"PG.standing(PG.passport('{c}')).t")

with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    # ---- phase 0
    g = fresh(b); to_eligible(g); approve(g); a = pp(g)['evidenceAtApproval']; n = J(g, 'PG.S.evidence.length'); runp(g, 'required')
    ok('A00.4', a == pp(g)['evidenceAtApproval'] and J(g, 'PG.S.evidence.length') == n + 2, 'passport evidence identical after rerun')
    do(g, 'ctx', 'lost'); ok('A00.5', st(g) == 'Suspended' and 'EV-105' in J(g, "PG.standing(PG.passport('v2')).why[0][0]"), 'missing reused record named'); do(g, 'ctx', 'lost')
    J(g, "PG.S.bound=false"); g.wait_for_timeout(50); ok('A00.6', st(g) == 'Suspended', 'lost binding suspends'); J(g, "PG.S.bound=true")
    do(g, 'ctx', 'site'); ok('A00.6', st(g) == 'Approved' and g.locator('text=Not covered').count() > 0 or do(g, 'tabgo', 'challenge') or g.locator('text=Not covered').count() > 0 and st(g) == 'Approved', 'site B request leaves A intact'); do(g, 'ctx-reset')
    g = fresh(b); do(g, 'preset', 'route'); g.click('#labRun'); J(g, "PG.S.lab.t=12"); g.wait_for_timeout(200); g.click('text=Stop'); g.wait_for_timeout(200)
    r = J(g, "PG.S.runs[0]"); n = J(g, 'PG.S.evidence.length'); do(g, 'replay', r['id']); J(g, "PG.S.lab.t=999"); g.wait_for_timeout(400)
    ok('A00.7', r['outcome']['result'] == 'inconclusive' and not any('delivered' in e['text'] for e in r['events']) and J(g, 'PG.S.lab.t') <= r['terminal']['cut'] and J(g, 'PG.S.evidence.length') == n and 'Stopped early' in g.inner_text('.lt'), 'stopped run replays to its cutoff, mints nothing')
    # ---- phase 1
    g = fresh(b, mode='text=Open Studio'); g.fill('#rq', 'atlas'); g.wait_for_timeout(200); one = g.locator('.rg tbody tr').count(); g.click('text=R-104 Atlas'); g.click('#fork'); g.wait_for_timeout(200); do(g, 'allm')
    g.fill('#rq', ''); g.wait_for_timeout(200); ok('A01.1', one == 1 and g.locator('.rg tbody tr').count() == 2 and J(g, "PG.changedParts().join()") == 'ctl' and J(g, "PG.cfgStatus('v1').t+PG.cfgStatus('v2').t") == 'ApprovedHeld', 'two machines after fork')
    do(g, 'machine', 'R-104'); g.wait_for_timeout(600); g.click('#pin-lid'); g.wait_for_timeout(200); x = g.inner_text('.bom .cdet h2'); g.click('.pli:has-text("Parallel gripper")'); g.wait_for_timeout(200)
    t = g.locator('#toast').bounding_box(); e = g.locator('.exp').bounding_box(); ok('A01.2', x == 'Safety lidar' and g.get_attribute('#pin-grp', 'aria-pressed') == 'true' and (t['y'] + t['height'] < e['y'] or t['y'] > e['y'] + e['height']), 'label, list and detail agree')
    m = J(g, "PG.manifest('R-104','v1')"); same = J(g, "PG.checkManifest(JSON.stringify(PG.manifest('R-104','v1'))).head"); m['components'][2]['dependsOn'] = ['nope']; bad = g.evaluate("t=>PG.checkManifest(t).err", json.dumps(m))
    do(g, 'allm'); g.click('#regBtn'); g.fill('#mi', 'R-104'); g.fill('#mn', 'Dup'); g.click('text=Check it'); g.wait_for_timeout(150); dup = 'already in use' in g.inner_text('.res'); g.fill('#mi', 'R-200'); g.click('text=Check it'); g.wait_for_timeout(150); g.click('text=Register R-200'); g.wait_for_timeout(250); three = g.locator('.rg tbody tr').count()
    do(g, 'reset-ok'); ok('A01.3', 'No changes' in same and bad[0][0] == 'components[2].dependsOn[0]' and dup and three == 3 and J(g, 'PG.S.extra.length') == 0, 'manifest round trip, broken field named')
    do(g, 'fork', 'stay'); do(g, 'mtabgo', 'caps'); ok('A01.4', J(g, "PG.capState('CAP-07','v1').t") == 'Not demonstrated' and 'Unknown' in J(g, "PG.capState('CAP-07','v2').t") and 'Prohibited' in g.inner_text('.ct'), 'unknown before discovery')
    runp(g, 'upgrade'); do(g, 'mtabgo', 'caps'); g.check('#co'); g.wait_for_timeout(200); ok('A01.5', J(g, "PG.capState('CAP-07','v2').t") == 'Newly observed' and J(g, "PG.capState('CAP-05','v2').t") == 'Declared only' and 'Identify parcel' not in g.inner_text('.ct'), 'discovered from observations')
    g.click('.steps button:has-text("Latch opens")'); g.wait_for_timeout(300); a = J(g, "PG.S.lab.status+PG.S.lab.t.toFixed(0)"); do(g, 'mtabgo', 'caps'); ok('A01.6', a.startswith('replay2') and g.is_checked('#co') and J(g, "PG.capState('CAP-07','v2').t") == 'Newly observed', 'trace opens the run, filter kept')
    # ---- phase 2
    g = fresh(b); do(g, 'fork', 'stay'); do(g, 'preset', 'required'); g.click('.cfgx summary'); g.click('text=Edit environment'); g.fill('#z0', '30'); g.press('#z0', 'Tab'); g.wait_for_timeout(200); diff = g.locator('.envf .chd').count(); g.click('text=Cancel'); g.wait_for_timeout(200); n = J(g, 'PG.S.envs.length')
    do(g, 'env-edit', 'ENV-01'); g.fill('#bx', '33'); g.press('#bx', 'Tab'); g.fill('#z0', '30'); g.press('#z0', 'Tab'); g.fill('#z3', '14'); g.press('#z3', 'Tab'); g.wait_for_timeout(200); g.click('text=Save as a new environment'); g.wait_for_timeout(300)
    ok('A02.1', diff >= 1 and n == 3 and J(g, 'PG.S.envs.length') == 4 and J(g, "PG.S.lab.lanes[0].env") == 'ENV-04' and J(g, "PG.S.envs[0].zone[0]") == 40, 'cancel changes nothing, save creates a snapshot'); g.click('#labRun'); g.wait_for_timeout(200); g.click('text=Skip to result'); g.wait_for_timeout(300); ok('A02.1', J(g, "PG.S.runs.find(r=>r.scope.mission==='M-001').outcome.prop") == 'Denied by CTRL-03', 'enlarged zone changes the decision')
    do(g, 'env-edit', 'ENV-01'); g.fill('#z0', '46'); g.press('#z0', 'Tab'); g.wait_for_timeout(200); bad = g.get_attribute('#z0', 'aria-invalid') == 'true' and g.locator('text=Save as a new environment').is_disabled(); do(g, 'env-cancel')
    do(g, 'siteruns', 'Warehouse B'); g.click('#labRun'); g.wait_for_timeout(200); g.click('text=Skip to result'); g.wait_for_timeout(300); ok('A02.2', bad and J(g, "PG.S.runs.slice(-2).map(r=>r.outcome.done).join()").count('held by policy') == 1 and J(g, "PG.release('v2').status") == 'held' and J(g, "PG.decide({where:'lab',site:'',asset:'standard'}).r") == 'hold', 'site B held, bad zone blocked')
    do(g, 'preset', 'route'); do(g, 'lane-two'); g.wait_for_timeout(150); a = g.inner_text('.vb'); g.evaluate("document.querySelector('.cfgx').open=true"); g.select_option('#l-seed1', '44'); g.wait_for_timeout(200); c1 = g.inner_text('.vb'); g.select_option('#l-env1', 'ENV-02'); g.wait_for_timeout(200); c2 = g.inner_text('.vb')
    ok('A02.3', 'identical' in a and 'Only the seed' in c1 and '2 things differ' in c2, 'comparison label follows the inputs'); four = True
    for q in ['upgrade', 'required', 'control', 'route']: do(g, 'preset', q); four &= J(g, "PG.S.lab.preset") == q and g.locator('#labRun').is_visible()
    ok('A02.3', four, 'all four presets reopen')
    runp(g, 'upgrade'); g.wait_for_timeout(900); v = lambda s: g.locator(s).first.bounding_box(); ok('A02.4', all(v(s)['y'] + v(s)['height'] <= 800 for s in ['.find h2', '.lt', '.find .btn.pri', '.tr.lab']), 'finding and action above the fold at 1280x800')
    q = J(g, "(()=>{const r=PG.laneRecs()[1],t=PG.split().t,L=r.events.find(e=>e.text==='Latch opens').t;return [PG.at(r,t-1).door,PG.at(r,L).door]})()"); do(g, 'flat'); g.wait_for_timeout(300); two = g.locator('.plan2d svg').count(); do(g, 'flat'); g.wait_for_timeout(300); ok('A02.5', q[0] == 0 and q[1] > .95 and two == 2 and g.locator('canvas.twin').count() == 1, 'latch state matches before and after, 2D and 3D')
    runp(g, 'control'); o = J(g, "PG.S.runs.slice(-2).map(r=>r.outcome.result+r.outcome.pol)"); ex = J(g, "(()=>{const r=PG.S.runs.find(x=>x.scope.control==='enforce'&&x.scope.mission==='M-002'&&x.scope.site==='Warehouse A');return r.events.some(e=>e.type==='execution'&&e.pid==='p1')})()"); ok('A02.6', sorted(o) == ['failViolation', 'passCompliant'] and not ex, 'denial has no execution event')
    slow = J(g, "(()=>{const s=PG.scopeOf({cfg:'v2',mission:'M-002',control:'observe',env:'ENV-01',seed:42});return PG.evaluateRec(PG.produce(s)).why})()"); ok('A02.6', slow == J(g, "PG.S.runs.find(r=>r.scope.cfg==='v2'&&r.outcome.result==='fail').outcome.why"), 'skip and playback agree')
    # ---- phase 3
    g = fresh(b); do(g, 'fork', 'stay'); do(g, 'asmgo', 'AS-04'); g.click('text=See affected tests'); g.wait_for_timeout(250); a = g.inner_text('.cat'); do(g, 'vtab', 'cov'); do(g, 'vtab', 'catalog'); ok('A03.1', 'SC-06' in a and 'SC-01' not in a and g.input_value('#vq') == 'AS-04' and J(g, "PG.selection().filter(x=>['SC-01','SC-06'].includes(x.s.id)).every(x=>x.sel)") and J(g, "PG.selection().find(x=>x.s.id==='SC-13').why") == 'reuse', 'assumption filters the catalog, reuse explained')
    do(g, 'bind'); do(g, 'suite', 'ctrl'); g.wait_for_timeout(600); g.click('.qb >> text=Cancel'); g.wait_for_timeout(200); q = J(g, "[PG.S.suite.status,PG.S.suite.i,Object.keys(PG.S.cov.ctrl).length]"); g.wait_for_timeout(500); ok('A03.2', q[0] == 'cancelled' and 0 < q[1] < 32 and q[1] == q[2] and J(g, 'PG.S.suite.i') == q[1], 'cancelled items stay not run')
    g = fresh(b); do(g, 'fork', 'stay'); do(g, 'bind'); do(g, 'suite1', 'SC-01,ctrl'); g.wait_for_timeout(500); ok('A03.2', J(g, "PG.release().status") == 'held', 'RT-1 alone leaves v2 held')
    do(g, 'vtabgo', 'cov'); g.click('.vo summary'); g.check('#vo-omit'); do(g, 'suite1', 'SC-06,ctrl'); g.wait_for_timeout(500); a = J(g, "PG.S.cov.ctrl['SC-06'].o"); h = J(g, "PG.release().status+PG.graph('v2').nodes.find(n=>n.id==='rt2').t"); g.uncheck('#vo-omit'); g.check('#vo-unknown'); g.wait_for_timeout(150); ok('A03.3', a == 'inconclusive' and h == 'heldRequired' and J(g, "PG.selection().every(x=>x.sel)"), 'missing sensor is inconclusive, unknown link selects all'); g.uncheck('#vo-unknown')
    do(g, 'vtab', 'bench'); n = J(g, "[PG.S.evidence.length,PG.S.passports.length].join()"); g.click('#benchRun'); g.wait_for_timeout(200); mid = J(g, "!!PG.S.bench"); g.click('text=Skip to result'); g.wait_for_timeout(300); B = J(g, "PG.S.bench"); ok('A03.4', not mid and B['F'] == 32 and B['S'] == len([r for r in B['rows'] if r['sel']]) and B['ok'] and '0 missed' in g.inner_text('.bs'), f"{B['S']} of {B['F']} selected, none missed")
    ok('A03.6', n == J(g, "[PG.S.evidence.length,PG.S.passports.length].join()") and 'Not measured' in g.inner_text('.bs'), 'benchmark leaves records alone'); g.check('#vo-weak'); g.wait_for_timeout(200); old = g.locator('text=Something changed since').count(); g.click('#benchRun'); g.wait_for_timeout(200); g.click('text=Skip to result'); g.wait_for_timeout(300); T = g.inner_text('#main'); ok('A03.5', old == 1 and 'missed SC-09' in T and 'Fewer scenarios' not in T, 'omission named, savings hidden')
    # ---- phase 4
    g = fresh(b); D = lambda q: g.evaluate("q=>PG.decide(q).r", q); L = {'where': 'lab', 'cfg': 'v2'}; ok('A04.1', [D({**L, 'site': 'Warehouse A', 'asset': 'standard'}), D({**L, 'site': 'Warehouse A', 'asset': 'controlled'}), D({**L, 'site': '', 'asset': 'standard'})] == ['allow', 'deny', 'hold'], 'allow, deny, hold')
    to_eligible(g); approve(g); do(g, 'ptabgo', 'edit'); g.click('text=Start a draft'); g.click('text=Add a rule'); g.wait_for_timeout(200); inv = g.locator('text=Publish version 2').is_disabled(); g.select_option('#r-a2', 'controlled'); g.select_option('#r-p2', 'allow'); g.wait_for_timeout(200); ov = 'overlaps a denial' in g.inner_text('#main'); same = D({**L, 'site': 'Warehouse A', 'asset': 'controlled'})
    g.click('text=Publish version 2'); g.click('#publishOk'); g.wait_for_timeout(250); ok('A04.1', ov and same == 'deny' and D({**L, 'site': 'Warehouse A', 'asset': 'controlled'}) == 'deny', 'draft inert, denial wins after publishing'); ok('A04.2', inv and st(g) == 'Under review' and J(g, "PG.S.policies.map(p=>p.status).join()") == 'Superseded,Published', 'invalid draft blocked, history kept')
    g = fresh(b); do(g, 'fork', 'stay'); runp(g, 'upgrade'); do(g, 'impact', 'v2'); g.wait_for_timeout(300); tr = J(g, "[...PG.graph('v2').trail('ctl')].join()"); gr = g.locator('.gr .nd').count(); g.click('.seg.vw >> text=List'); g.wait_for_timeout(200); g.click('text=Everything'); g.wait_for_timeout(200); li = g.locator('.gl .nl').count(); ok('A04.3', all(k in tr for k in ['c7', 'as4', 'ctrl', 'rt2', 'e2', 'auth']) and gr == li, 'chain complete, graph and list agree')
    g.click('.seg.vw >> text=Graph'); g.wait_for_timeout(150); g.click('#n-as1'); g.wait_for_timeout(150); g.click('text=Open in the registry'); g.wait_for_timeout(200); g.click('.nd-d >> text=Edit'); g.wait_for_timeout(200); [g.uncheck(f'#a-tests-{t}') for t in ['RT-1']]; g.wait_for_timeout(200); e1 = 'Choose at least one test' in g.inner_text('.nd-d'); g.check('#a-tests-RT-1'); g.fill('#a-o', 'Operations'); g.wait_for_timeout(200); g.click('text=Save version 2'); g.wait_for_timeout(200); ok('A04.2', e1 and st(g, 'v1') == 'Under review', 'assumption edit is versioned and reopens v1')
    g = fresh(b); to_eligible(g); hs = []
    for k in ['expired', 'lost', 'cam', 'control']: do(g, 'ctx', k); hs.append(J(g, "PG.release('v2').status")); do(g, 'ctx', k)
    do(g, 'review', 'v2'); g.click('#approveBtn'); g.click('text=Simulate a change'); g.wait_for_timeout(200); stale = 'out of date' in g.inner_text('#dlg'); g.keyboard.press('Escape'); ok('A04.4', hs == ['held'] * 4 and stale and J(g, "PG.S.passports.length") == 1, 'each condition holds, stale review refused')
    g.wait_for_timeout(200); g.click('#approveBtn'); g.click('text=Not yet'); d0 = J(g, 'PG.S.decisions.length'); g.click('#approveBtn'); g.click('#rejectGo'); g.fill('#rj', 'Needs a night shift test'); g.click('#rejectOk'); g.wait_for_timeout(250); d1 = J(g, "PG.S.decisions.map(d=>d.kind).join()"); rj = J(g, "PG.release('v2').status"); runp(g, 'required'); approve(g); ok('A04.5', d0 == 0 and d1 == 'Rejected' and rj == 'rejected' and J(g, "PG.S.decisions.map(d=>d.kind).join()") == 'Rejected,Approved', 'cancel, reject and approve are distinct')
    do(g, 'tabgo', 'challenge'); g.click('.cx >> text=Warehouse B'); g.wait_for_timeout(200); a = st(g); do(g, 'ctx', 'expired'); c = st(g); do(g, 'ctx-reset'); do(g, 'revoke', 'v2'); g.fill('#rj', 'Demo'); g.click('#rejectOk'); g.wait_for_timeout(200); do(g, 'ctx-reset'); rv = st(g); do(g, 'reset-ok'); ok('A04.6', a == 'Approved' and c == 'Under review' and rv == 'Revoked' and J(g, "PG.S.passports.length") == 1 and J(g, "PG.S.evidence.length") == 5, 'scope, expiry and revocation behave separately')
    g = fresh(b); g.click('#st3'); ff(g, 20.4); g.click('#cmdOk'); ff(g, 3); g.click('#cmdOk'); ff(g, 42); a = [J(g, "PG.S.incident.stage"), st(g, 'v1')]; do(g, 'preset', 'route'); g.click('#labRun'); J(g, "PG.S.lab.t=9"); g.wait_for_timeout(150); g.click('text=Stop'); g.wait_for_timeout(150); s1 = J(g, "PG.cleared('v1')"); runp(g, 'route'); ok('A04.7', a == ['closed', 'Under review'] and not s1 and J(g, "PG.cleared('v1')") and st(g, 'v1') == 'Under review', 'only a finished route check clears it, then a person confirms')
    approve(g, 'v1'); ok('A04.7', st(g, 'v1') == 'Approved', 'reissued by a reviewer')
    g = fresh(b); g.click('#st3'); ff(g, 20.4); g.click('#cmdNo'); ff(g, 12); E = J(g, "PG.S.ops.events.map(e=>e.text)"); a = not any('Pause R-104 ack' in t for t in E) and any('Stops at the edge' in t for t in E); g = fresh(b); g.click('#st3'); ff(g, 34); E = J(g, "PG.S.ops.events.map(e=>e.text)"); ok('A04.8', a and any('expired' in t for t in E) and not any('Pause R-104 ack' in t for t in E), 'rejected and expired proposals never run')
    do(g, 'robot', 'R-105'); g.wait_for_timeout(200); ok('A04.8', 'Route deviation' not in g.inner_text('.insp'), 'Relay shows none of Atlas\'s incident')
    g = fresh(b); to_eligible(g); approve(g); do(g, 'ctx', 'control'); do(g, 'tabgo', 'audit'); A = J(g, "PG.S.audit.map(a=>a.text).join('|')"); i = [A.find(t) for t in ['Candidate v2 created', 'newly observed', 'CTRL-03 bound', 'approved for simulation', 'switched off', 'now suspended']]; n = J(g, 'PG.S.audit.length'); g.select_option('#af', 'incident'); g.wait_for_timeout(200); em = 'Nothing of this kind' in g.inner_text('#main'); g.click('text=Show everything'); g.wait_for_timeout(200); do(g, 'moment'); do(g, 'tabgo', 'audit'); ok('A04.9', min(i) >= 0 and i == sorted(i) and em and J(g, 'PG.S.audit.length') == n, 'upgrade to reassessment in order, replay adds nothing')
    # ---- phase 5
    g = fresh(b, 1280, 800, '#launch'); seen = []
    for _ in range(20):
        if J(g, "PG.steps().every(s=>s.ok)"): break
        seen.append(g.inner_text('#guideGo')); g.click('#guideGo'); g.wait_for_timeout(450)
        if J(g, "document.querySelector('#dlg').open"): g.check('#ack'); g.click('#approveOk'); g.wait_for_timeout(250)
    done = J(g, "PG.steps().every(s=>s.ok)"); do(g, 'evidence', 'EV-104'); g.click('#resetBtn'); g.click('#wsReset'); g.click('#resetOk'); g.wait_for_timeout(300); ok('A05.1', done and J(g, "PG.steps().filter(s=>s.ok).length") == 0 and not g.errs, f'{len(seen)} clicks to finish, then reset')
    for (w, h) in [(1440, 900), (1280, 800)]:
        g = fresh(b, w, h, '#launch'); do(g, 'present'); g.wait_for_timeout(300)
        for _ in range(24):
            if J(g, "PG.steps().every(s=>s.ok)"): break
            if g.locator('#presGo').count(): g.click('#presGo')
            else: g.click('#presNext')
            g.wait_for_timeout(450)
            if J(g, "document.querySelector('#dlg').open"): g.check('#ack'); g.click('#approveOk'); g.wait_for_timeout(250)
        n = J(g, "[PG.S.runs.length,PG.S.evidence.length,PG.S.decisions.length,PG.S.passports.length].join()"); [do(g, 'pres-nav', '-1') for _ in range(7)]; [do(g, 'pres-nav', '1') for _ in range(7)]
        ok('A05.2', J(g, "PG.steps().every(s=>s.ok)") and n == J(g, "[PG.S.runs.length,PG.S.evidence.length,PG.S.decisions.length,PG.S.passports.length].join()") and not g.errs, f'presenter at {w}x{h}, going back repeats nothing')
        g.keyboard.press('Escape'); g.wait_for_timeout(200); ok('A05.2', not J(g, "PG.S.present"), 'Escape leaves presenter mode')
    g = fresh(b, mode='#launch'); do(g, 'preset', 'upgrade'); ok('A05.3', g.locator('text=This experiment needs candidate v2').count() == 1, 'missing prerequisite explained'); do(g, 'present'); do(g, 'pres-nav', '1'); ok('A05.3', J(g, "PG.S.pz.i") == 0, 'cannot skip an unfinished chapter')
    ok('A05.4', all(u.startswith(URL) for u in g.reqs), 'no outside requests')
    for h in ['mission', 'machines', 'lab', 'policies', 'assurance', 'evidence']:
        g.goto('about:blank'); g.goto(URL + 'index.html#' + h); g.wait_for_selector('#main'); ok('A05.5', J(g, 'PG.S.view') == h, '#' + h)
    # ---- layout
    for (w, h) in [(1440, 900), (1280, 800), (1024, 768), (720, 960), (390, 844)]:
        g = fresh(b, w, h); to_eligible(g); approve(g); bad = []
        for v in [('go', 'mission'), ('allm', ''), ('mtabgo', 'parts'), ('mtabgo', 'conf'), ('mtabgo', 'caps'), ('preset', 'upgrade'), ('env-edit', 'ENV-01'), ('env-cancel', ''), ('vtabgo', 'catalog'), ('vtabgo', 'cov'), ('vtabgo', 'bench'), ('ptabgo', 'test'), ('ptabgo', 'lib'), ('draft', '1'), ('ptabgo', 'edit'), ('ptabgo', 'ctl'), ('impact', 'v2'), ('asmgo', 'AS-04'), ('tabgo', 'ledger'), ('review', 'v2'), ('review', 'all'), ('tabgo', 'passports'), ('tabgo', 'challenge'), ('tabgo', 'audit'), ('go', 'incident')]:
            do(g, *v); g.wait_for_timeout(60)
            if J(g, "document.documentElement.scrollWidth>innerWidth+1||(()=>{const m=document.querySelector('#main');return m.scrollWidth>m.clientWidth+1})()"): bad.append('/'.join(v))
        ok('LAYOUT', not bad and not g.errs, f'{w}x{h} no sideways scroll ' + ' '.join(bad) + ' '.join(g.errs[:2]))
    g = fresh(b, 1280, 800, reduced_motion='reduce'); runp(g, 'upgrade') if False else do(g, 'fork', 'stay'); runp(g, 'upgrade'); ok('MOTION', J(g, "PG.debug.twin.goal") is None, 'camera cuts instantly with reduced motion'); b.close()
    b = p.chromium.launch(args=['--disable-gpu', '--disable-3d-apis']); g = fresh(b); g.wait_for_timeout(300); ok('NO-3D', g.locator('.plan2d svg').count() == 1 and not g.errs, '2D plan without WebGL'); do(g, 'fork', 'stay'); runp(g, 'upgrade'); do(g, 'mtabgo', 'parts'); ok('NO-3D', g.locator('.pli').count() == 6 and not g.errs, 'parts list without WebGL'); b.close()
f = [k for k, v in R.items() if not all(c for c, _ in v)]; print(f"\n{len(R) - len(f)} of {len(R)} groups pass", 'FAILED: ' + ', '.join(f) if f else ''); json.dump(R, open('/tmp/acceptance.json', 'w'), indent=1)
