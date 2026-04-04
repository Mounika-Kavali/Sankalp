/* eslint-disable @typescript-eslint/no-explicit-any */
import paths from "@/paths";

export type PathKey = keyof typeof paths;
export type PathValue = typeof paths[PathKey];

export function getPath(pathConfig: any, ...args: (string | number)[]): string {
  if (typeof pathConfig === 'string') {
    return pathConfig;
  }

  if (pathConfig?.getPath && typeof pathConfig.getPath === 'function') {
    return pathConfig.getPath(...args);
  }

  if (pathConfig?.path) {
    return pathConfig.path;
  }

  throw new Error(`Invalid path configuration: ${JSON.stringify(pathConfig)}`);
}

export function getNestedPath(pathString: string): unknown {
  const pathKeys = pathString.split('.');

  return pathKeys.reduce((acc: unknown, key: string) => {
    if (acc && typeof acc === 'object' && key in acc) {
      return (acc as Record<string, unknown>)[key];
    }
    return null;
  }, paths);
}

function getNestedValue(obj: any, dotPath: string): any {
  return dotPath.split('.').reduce((acc, key) => (acc?.[key] ? acc[key] : null), obj);
}

export function getBreadcrumbChain(currentPath: string): Array<{ id: number,
    label: string, path: string }> {
  const breadcrumbs: Array<{ id: number, label: string, path: string }> = [];

  function matchesPattern(pattern: string, actualPath: string): boolean {
    if (pattern === '*') {
      return true;
    }
    const regexPattern = pattern
      .replace(/:[^/]+/g, '[^/]+')
      .replace(/\//g, '\\/');

    return new RegExp(`^${regexPattern}$`).test(actualPath);
  }

  function extractParams(pattern: string, actualPath: string): Record<string, string> {
    const patternParts = pattern.split('/');
    const actualParts = actualPath.split('/');
    const params: Record<string, string> = {};

    patternParts.forEach((part, index) => {
      if (part.startsWith(':') && actualParts[index]) {
        params[part.slice(1)] = actualParts[index];
      }
    });

    return params;
  }

  function findMatch(obj: any): { config: any; key: string } | null {
    let result: { config: any; key: string } | null = null;

    Object.entries(obj).some(([key, value]) => {
      if (typeof value === 'object' && value !== null) {
        const config = value as any;

        if (config.path && matchesPattern(config.path, currentPath)) {
          result = { config, key };
          return true;
        }

        const nested = findMatch(config);
        if (nested) {
          result = nested;
          return true;
        }
      }
      return false;
    });

    return result;
  }

  const matchResult = findMatch(paths);

  if (!matchResult) return breadcrumbs;

  const { config: matchedConfig } = matchResult;

  // Walk up through parent hierarchy
  const chain: any[] = [];

  let current: any = matchedConfig;

  while (current) {
    chain.unshift(current);

    if (!current.parent) break;

    const parentConfig = getNestedValue(paths, current.parent);
    current = parentConfig;
  }

  // Always prepend root if not already
  if (chain.length === 0 || chain[0] !== paths.root) {
    chain.unshift(paths.root);
  }

  const params = extractParams(matchedConfig.path, currentPath);

  const visibleBreadcrumbs = chain
    .filter((node) => !node.breadcrumbHidden)
    .map((node) => {
      let resolvedPath = node.path;

      if (node.path.includes(':')) {
        if (node.path.includes(':employeeId')) {
          resolvedPath = node.getPath?.(params.employeeId) ?? currentPath;
        } else if (node.path.includes(':appraisalId')) {
          resolvedPath = node.getPath?.(params.appraisalId) ?? currentPath;
        } else {
          resolvedPath = node.getPath?.(...Object.values(params)) ?? currentPath;
        }
      }

      return {
        id: node.id,
        label: node.label,
        path: resolvedPath
      };
    });

  breadcrumbs.push(...visibleBreadcrumbs);

  return breadcrumbs;
}
