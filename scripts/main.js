// ============================================================================
// main.js
// Entry point for features shared by every page.
// The footer (Phase 4) will be added here.
// ============================================================================

import { renderNavigation } from "./navigation.js";
import { initTheme } from "./theme.js";

// Order matters: the navigation creates the theme switch, so build it first.
renderNavigation();
initTheme();