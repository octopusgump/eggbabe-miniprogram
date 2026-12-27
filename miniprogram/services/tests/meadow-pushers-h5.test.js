const assert = require('assert');
const bridge = require('../meadow-pushers-h5');

assert.equal(bridge.normalizePetId({ prototype: '锦鲤' }), 'koi');
assert.equal(bridge.normalizePetId({ prototype: '玉兔' }), 'yutu');
assert.equal(bridge.normalizePetId({ petId: 'koi' }), 'koi');
assert.equal(bridge.normalizePetId(null), 'yutu');

assert.equal(bridge.isValidH5Url('https://example.com/meadow/index.html'), true);
assert.equal(bridge.isValidH5Url('http://127.0.0.1:4173/index.html'), false);
assert.equal(bridge.isValidH5Url('http://127.0.0.1:4173/index.html', { allowLocalHttp: true }), true);
assert.equal(bridge.isValidH5Url('http://localhost:5173/', { allowLocalHttp: true }), true);
assert.equal(bridge.isValidH5Url('http://evil.example.com/', { allowLocalHttp: true }), false);

assert.equal(
  bridge.buildMeadowUrl('https://example.com/meadow/index.html', { pet: { prototype: '锦鲤' } }),
  'https://example.com/meadow/index.html?embed=1&lang=zh&pet=koi'
);
assert.equal(
  bridge.buildMeadowUrl('http://127.0.0.1:4173/index.html?debug=1', { pet: { prototype: '玉兔' }, allowLocalHttp: true }),
  'http://127.0.0.1:4173/index.html?debug=1&embed=1&lang=zh&pet=yutu'
);
assert.equal(bridge.buildMeadowUrl(''), '');

console.log('牧场推推乐 H5 桥接 URL 与校验单测通过。');
