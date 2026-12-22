import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ConfigLoader } from '../internal/ConfigLoader.js';
import { listScripts } from './listScripts.js';

vi.mock('../internal/ConfigLoader.js', () => ({
  ConfigLoader: { load: vi.fn() },
}));

describe(listScripts, () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the names from the resolved configuration', async () => {
    const config = { scripts: { build: 'pnpm exec tsc', test: 'pnpm exec vitest' } };
    vi.mocked(ConfigLoader.load).mockResolvedValue({
      config,
      configFile: '/cwd/managed-script.config.ts',
      layers: [{ config }],
    });

    await expect(listScripts({ cwd: '/cwd' })).resolves.toEqual(['build', 'test']);
    expect(ConfigLoader.load).toHaveBeenCalledWith({ cwd: '/cwd' });
  });
});
