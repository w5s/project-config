import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ConfigLoader } from '../internal/ConfigLoader.js';
import { ManagedScript } from '../ManagedScript.js';

vi.mock('../internal/ConfigLoader.js', () => ({
  ConfigLoader: { load: vi.fn() },
}));

describe(ManagedScript.listScripts, () => {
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

    await expect(ManagedScript.listScripts({ cwd: '/cwd' })).resolves.toEqual(['build', 'test']);
    expect(ConfigLoader.load).toHaveBeenCalledWith({ cwd: '/cwd' });
  });
});
