import { describe, it, expect, vi } from 'vitest';
import { permissionGroups, roleCopy, validNewRoleCode, permissionLabel } from './presentation';
import { boNavigation } from './navigation';

vi.mock('../../i18n/generated-translations', async (importOriginal) => {
  const original = await importOriginal<typeof import('../../i18n/generated-translations')>();
  return { ...original, generatedTranslation: (language: string | null, key: string) =>
    key === 'bo.mails.permissions.list' ? (language === 'fr' ? 'Consulter les e-mails' : 'View emails') : original.generatedTranslation(language, key) };
});

describe('BO Roles', () => {
  it('uses the localized ACL default, preserving literal overrides', () => {
    const row = { code: 'mails.list', resource: 'mails', action: 'list',
      label: 'bo.mails.permissions.list', default_label: 'bo.mails.permissions.list', technical: false };
    expect(permissionLabel('fr', row)).toBe('Consulter les e-mails');
    expect(permissionLabel('de', row)).toBe('View emails');
    expect(permissionLabel('fr', { ...row, label: 'Personal label' })).toBe('Personal label');
    expect(permissionLabel('fr', { ...row, default_label: undefined })).toBe(row.label);
  });
  it('declares a protected BO navigation probe', () => {
    expect(boNavigation.resource).toBe('roles');
    expect(boNavigation.probe).toBe('/apibo/roles');
  });
  it('localizes role management', () => {
    expect(roleCopy('fr').create).toBe('Nouveau rôle');
    expect(roleCopy('en').delete).toBe('Delete');
    expect(roleCopy('es-ES').delete).toBe('Delete');
    expect(roleCopy('es-MX').create).toBe('New role');
  });
  it('rejects native, malformed or reserved role codes', () => {
    expect(validNewRoleCode('ROLE_EDITOR')).toBe(true);
    expect(validNewRoleCode('ROLE_ADMIN')).toBe(false);
    expect(validNewRoleCode('ROLE_DEV')).toBe(false);
    expect(validNewRoleCode('ROLE_bad')).toBe(false);
  });
  it('groups declared permissions for native checkbox editor', () => {
    const groups = permissionGroups([
      { code: 'admins.list', resource: 'admins', action: 'list', label: 'List', technical: false },
      { code: 'roles.list', resource: 'roles', action: 'list', label: 'List', technical: false }
    ]);
    expect(Object.keys(groups)).toEqual(['admins', 'roles']);
  });
});
