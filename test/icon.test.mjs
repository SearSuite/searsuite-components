import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';
import * as icons from '@searsuite/sear-components/icons';
import { files046 } from '@searsuite/sear-components/icons/files';
import { IconArtwork } from '@searsuite/sear-components/icon-artwork';
import { Icon, iconGroups, iconNames } from '../dist/index.js';
import { iconData } from '../dist/strokeIcons.js';
import { UiIcon } from '../dist/UiIcon.js';
import { uiIconData } from '../dist/uiIconData.js';
import { uiIconNames } from '../dist/uiIconNames.js';

test('exports every icon from the Stroke sheet in one category', () => {
  assert.equal(iconGroups.length, 27);
  assert.equal(iconNames.length, 2490);
  assert.equal(iconGroups.reduce((count, group) => count + group.icons.length, 0), iconNames.length);
  assert.equal(new Set(iconGroups.flatMap(group => group.icons)).size, iconNames.length);
});

test('renders source vectors with inherited color and accessible labeling', () => {
  const hidden = renderToStaticMarkup(React.createElement(Icon, { name: 'arrows-001', size: 20 }));
  assert.match(hidden, /<svg[^>]*width="20"[^>]*height="20"/);
  assert.match(hidden, /aria-hidden="true"/);
  assert.match(hidden, /stroke="currentColor"/);
  assert.doesNotMatch(hidden, /<rect[^>]*fill="white"/);

  const labeled = renderToStaticMarkup(React.createElement(Icon, { name: 'files-001', 'aria-label': 'File icon' }));
  assert.match(labeled, /role="img"/);
  assert.match(labeled, /aria-label="File icon"/);
  assert.doesNotMatch(labeled, /aria-hidden="true"/);
});

test('keeps selected UI artwork identical to the full catalog', () => {
  for (const [role, source] of Object.entries(uiIconNames)) {
    assert.equal(uiIconData[role], iconData[source]);
    assert.equal(
      renderToStaticMarkup(React.createElement(UiIcon, { name: role })),
      renderToStaticMarkup(React.createElement(Icon, { name: source })),
      role,
    );
  }
});

test('exposes every catalog definition as a static import', () => {
  for (const name of iconNames) {
    const symbol = name.replace(/-([a-z0-9])/g, (_, character) => character.toUpperCase());
    assert.equal(icons[symbol], iconData[name], name);
  }
  assert.equal(files046, icons.files046);
  assert.equal(IconArtwork, icons.IconArtwork);
  const props = { size: 14, strokeWidth: 2, 'aria-label': 'Import file' };
  assert.equal(
    renderToStaticMarkup(React.createElement(IconArtwork, { definition: files046, ...props })),
    renderToStaticMarkup(React.createElement(Icon, { name: 'files-046', ...props })),
  );
});

test('production bundles exclude artwork for unused icons', async () => {
  const entry = 'virtual:icon-on-demand';
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    plugins: [{
      name: 'icon-test-entry',
      resolveId: id => id === entry ? '\0' + entry : undefined,
      load: id => id === '\0' + entry ? `
        import { IconArtwork, files046 } from '@searsuite/sear-components/icons';
        globalThis.icon = [IconArtwork, files046];
      ` : undefined,
    }],
    build: {
      write: false,
      minify: false,
      rollupOptions: { input: entry, external: ['react', 'react/jsx-runtime'] },
    },
  });
  const code = result.output.filter(item => item.type === 'chunk').map(chunk => chunk.code).join('');
  assert.ok(code.includes(files046.viewBox));
  assert.ok(!code.includes(icons.files047.viewBox));
  assert.ok(!code.includes(icons.arrows001.viewBox));
  assert.ok(code.length < 10_000, `Single-icon bundle is ${code.length} bytes`);
});
