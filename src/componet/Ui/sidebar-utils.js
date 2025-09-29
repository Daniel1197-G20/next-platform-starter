import * as React from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

export const SIDEBAR_COOKIE_NAME = 'sidebar_state';
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
export const SIDEBAR_WIDTH = '16rem';
export const SIDEBAR_WIDTH_MOBILE = '18rem';
export const SIDEBAR_WIDTH_ICON = '3rem';
export const SIDEBAR_KEYBOARD_SHORTCUT = 'b';

export const SidebarContext = React.createContext(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  const isMobile = useIsMobile(); // ✅ now used

  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.');
  }

  // Return context + mobile state together
  return { ...context, isMobile };
}
