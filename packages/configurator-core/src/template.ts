import Handlebars from 'handlebars';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

import type { FileMode } from './FileMode.js';

import { file, fileSync } from './file.js';
import { fileExists } from './internal/fileExists.js';
import { fileExistsSync } from './internal/fileExistsSync.js';

export interface TemplateOptions {
  /**
   * Encoding used for the destination file.
   *
   * @default 'utf8'
   */
  readonly encoding?: BufferEncoding | undefined;

  /**
   * Destination file permissions.
   */
  readonly mode?: FileMode;

  /**
   * Destination file path.
   */
  readonly path: string;

  /**
   * UTF-8 encoded Handlebars template file path.
   */
  readonly source: string;

  /**
   * Variables supplied to the template.
   */
  readonly variables?: Record<string, unknown>;
}

/**
 * Render a Handlebars template into a file asynchronously.
 *
 * @param options
 * @example
 * ```ts
 * await template({
 *   source: 'templates/config.hbs',
 *   path: 'config.txt',
 *   variables: { name: 'project' },
 * });
 * ```
 */
export async function template(options: TemplateOptions): Promise<void> {
  const { encoding, mode, path, source, variables } = options;
  const sourceContent = await readFile(source, 'utf8');
  const content = render(sourceContent, variables);
  const exists = await fileExists(path);

  await file({
    encoding,
    mode,
    path,
    state: 'present',
    update: (previous) => exists && previous === content ? undefined : content,
  });
}

/**
 * Render a Handlebars template into a file synchronously.
 *
 * @example
 * ```ts
 * templateSync({
 *   source: 'templates/config.hbs',
 *   path: 'config.txt',
 *   variables: { name: 'project' },
 * });
 * ```
 * @param options
 */
export function templateSync(options: TemplateOptions): void {
  const { encoding, mode, path, source, variables } = options;
  const sourceContent = readFileSync(source, 'utf8');
  const content = render(sourceContent, variables);
  const exists = fileExistsSync(path);

  fileSync({
    encoding,
    mode,
    path,
    state: 'present',
    update: (previous) => exists && previous === content ? undefined : content,
  });
}

function render(source: string, variables: Record<string, unknown> = {}): string {
  return Handlebars.compile(source, { noEscape: true, strict: true })(variables);
}
