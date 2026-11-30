import { chmod, readFile, stat, utimes, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { template, type TemplateOptions, templateSync } from './template.js';
import { getTestPath } from './testing/index.js';

describe.each([
  ['template', async (options: TemplateOptions) => template(options)],
  ['templateSync', async (options: TemplateOptions) => templateSync(options)],
] as const)('%s', (_name, render) => {
  const testPath = getTestPath('template-');

  it('renders a template, including loops and unescaped text', async () => {
    const source = path.join(testPath, 'source.hbs');
    const dest = path.join(testPath, 'rendered.txt');
    await writeFile(source, '{{name}}\n{{#each items}}- {{this}}\n{{/each}}');

    await render({ path: dest, source, variables: { items: ['one', 'two'], name: 'A & B' } });

    await expect(readFile(dest, 'utf8')).resolves.toBe('A & B\n- one\n- two\n');
  });

  it('updates changed content and applies permissions', async () => {
    const source = path.join(testPath, 'update.hbs');
    const dest = path.join(testPath, 'update.txt');
    await writeFile(source, '{{name}}');
    await writeFile(dest, 'previous');
    await chmod(dest, 0o644);

    await render({
      mode: { owner: { read: true, write: true } },
      path: dest,
      source,
      variables: { name: 'updated' },
    });

    await expect(readFile(dest, 'utf8')).resolves.toBe('updated');
    expect((await stat(dest)).mode & 0o777).toBe(0o600);
  });

  it('creates an empty file and does not rewrite it when unchanged', async () => {
    const source = path.join(testPath, 'empty.hbs');
    const dest = path.join(testPath, 'empty.txt');
    await writeFile(source, '');

    await render({ path: dest, source });
    await expect(readFile(dest, 'utf8')).resolves.toBe('');
    await chmod(dest, 0o640);
    const oldTime = new Date('2000-01-01T00:00:00Z');
    await utimes(dest, oldTime, oldTime);

    await render({ path: dest, source });

    const info = await stat(dest);
    expect(info.mtime.getTime()).toBe(oldTime.getTime());
    expect(info.mode & 0o777).toBe(0o640);
  });

  it('applies permissions even when rendered content is unchanged', async () => {
    const source = path.join(testPath, 'unchanged.hbs');
    const dest = path.join(testPath, 'unchanged.txt');
    await writeFile(source, 'same');
    await writeFile(dest, 'same');
    await chmod(dest, 0o644);

    await render({ mode: { owner: { read: true } }, path: dest, source });

    expect((await stat(dest)).mode & 0o777).toBe(0o400);
  });

  it('fails without changing the destination when a variable is missing', async () => {
    const source = path.join(testPath, 'missing.hbs');
    const dest = path.join(testPath, 'missing.txt');
    await writeFile(source, '{{missing}}');
    await writeFile(dest, 'previous');

    await expect(render({ path: dest, source })).rejects.toThrow();
    await expect(readFile(dest, 'utf8')).resolves.toBe('previous');
  });

  it('propagates errors for a missing source or invalid template', async () => {
    const source = path.join(testPath, 'invalid.hbs');
    const dest = path.join(testPath, 'invalid.txt');
    await expect(render({ path: dest, source })).rejects.toThrow();

    await writeFile(source, '{{#if');
    await expect(render({ path: dest, source })).rejects.toThrow();
    await expect(stat(dest)).rejects.toThrow();
  });
});
