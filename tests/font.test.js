// 화면에 나올 수 있는 글자가 모두 fonts/alley-sans.woff에 들어 있는지 본다.
// 빠진 글자가 있으면: python tools/build_font.py <NotoSansKR-VF.ttf>
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
// tools/build_font.py의 TEXTS와 같은 목록
const TEXTS = ['index.html', 'js/brand.js', 'js/copy.js', 'js/nights.js', 'js/sources.js', 'js/survey.js', 'js/suggest.js', 'js/alley.js', 'js/live.js', 'js/ui.js', 'js/main.js', 'js/report.js', 'js/charts.js'];

test('글꼴 파일에 빠진 글자가 없다', () => {
  const have = new Set(read('fonts/chars.txt').replace(/\r?\n$/, ''));
  for (const f of TEXTS) {
    let t = read(f);
    if (f.endsWith('.js')) t = t.replace(/^\s*\/\/.*$/gm, '');
    const missing = [...new Set(t)].filter((c) => !/\s/.test(c) && !have.has(c));
    assert.deepEqual(missing, [], f + '에 글꼴에 없는 글자가 있다');
  }
});

test('글꼴 파일은 woff이고 작다', () => {
  const b = fs.readFileSync(path.join(ROOT, 'fonts/alley-sans.woff'));
  assert.equal(b.toString('latin1', 0, 4), 'wOFF');
  assert.ok(b.length < 150 * 1024, b.length + ' bytes');
});

test('글꼴을 부르는 곳과 파일 이름이 같다', () => {
  assert.match(read('css/tokens.css'), /@font-face\s*\{[^}]*"Alley Sans"[^}]*url\("\.\.\/fonts\/alley-sans\.woff"\)/);
});
