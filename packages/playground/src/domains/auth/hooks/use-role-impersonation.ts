/**
 * Hook for accessing role impersonation state.
 */

import { useContext } from 'react';

import { RoleImpersonationContext } from './role-impersonation-state';
import type { RoleImpersonationState } from './role-impersonation-state';

export type { RoleImpersonationState };

export function useRoleImpersonation(): RoleImpersonationState {
  const ctx = useContext(RoleImpersonationContext);
  if (!ctx) {
    // Return a no-op implementation when outside the provider
    return {
      impersonatedRole: null,
      impersonatedPermissions: null,
      isImpersonating: false,
      startImpersonation: async () => {},
      stopImpersonation: () => {},
      isSwitching: false,
    };
  }
  return ctx;
}
