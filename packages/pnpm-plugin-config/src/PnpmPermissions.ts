/**
 * What a single dependency may do.
 *
 * @see https://pnpm.io/settings/build#permissions
 */
export interface PnpmPackagePermission {
  /**
   * The package may run its build scripts. Outranks that package's `allowBuilds` entry.
   */
  readonly build?: boolean;

  /**
   * Agent skills pnpm may link. `true` links every skill, `false` links none, and a list links those names.
   *
   * @see https://pnpm.io/agent-skills
   */
  readonly skills?: boolean | ReadonlyArray<string>;
}

/**
 * Permissions keyed by package selector. Selectors use the same forms as `allowBuilds`.
 */
export type PnpmPermissionMap = Readonly<Record<string, PnpmPackagePermission>>;

/**
 * Structured `permissions` value, used to configure how unmatched selectors are reported.
 *
 * @see https://pnpm.io/settings/build#permissionsrules-and-permissionsunused
 */
export interface PnpmPermissionRules {
  readonly rules?: PnpmPermissionMap;
  readonly unused?: 'ignore' | 'warn';
}

/**
 * The `permissions` setting: a flat selector map, or `{ rules, unused }`.
 */
export type PnpmPermissions = PnpmPermissionMap | PnpmPermissionRules;

function mergePermissionMap(base: PnpmPermissionMap, extension: PnpmPermissionMap): PnpmPermissionMap {
  const merged: Record<string, PnpmPackagePermission> = {};
  for (const [selector, permission] of Object.entries(extension)) {
    if (permission != null) {
      merged[selector] = permission;
    }
  }
  for (const [selector, permission] of Object.entries(base)) {
    if (permission == null) {
      continue;
    }
    const extensionPermission = merged[selector];
    merged[selector] = extensionPermission == null
      ? permission
      : { ...extensionPermission, ...permission };
  }
  return merged;
}

/**
 * @namespace
 */
export const PnpmPermissions = Object.freeze({
  /**
   * Merge two `permissions` settings. Base package capabilities win; extension can add selectors and unset capabilities.
   * An extension written as `{ rules, unused }` keeps that shape.
   *
   * @param base
   * @param extension
   */
  merge(
    base: PnpmPermissions | undefined,
    extension: PnpmPermissions | undefined,
  ): PnpmPermissions | undefined {
    if (base == null && extension == null) {
      return undefined;
    }
    const rules = mergePermissionMap(permissionMapOf(base), permissionMapOf(extension));
    if (extension != null && isPermissionRules(extension)) {
      return { ...extension, rules };
    }
    if (extension == null && base != null && isPermissionRules(base)) {
      return { ...base, rules };
    }
    return rules;
  },

  /**
   * Convert a `permissions` setting to a flat selector map.
   *
   * @param permissions The permissions setting to convert to a flat selector map.
   * @returns A flat selector map representing the permissions.
   */
  toPermissionMap(
    permissions: PnpmPermissions | undefined,
  ): PnpmPermissionMap {
    return permissionMapOf(permissions);
  },
});

function isPackagePermission(value: unknown): value is PnpmPackagePermission {
  if (!isRecord(value)) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((key) => key === 'build' || key === 'skills');
}

function isPermissionRules(permissions: PnpmPermissions): permissions is PnpmPermissionRules {
  const hasUnusedPolicy = 'unused' in permissions && (permissions.unused === 'ignore' || permissions.unused === 'warn');
  const hasRules = 'rules' in permissions && !isPackagePermission(permissions.rules);
  return hasUnusedPolicy || hasRules;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function permissionMapOf(permissions: PnpmPermissions | undefined): PnpmPermissionMap {
  if (permissions == null) {
    return {};
  }
  if (isPermissionRules(permissions)) {
    return permissions.rules ?? {};
  }
  return permissions;
}
