// ============================================================================
// main.js
// Entry point for features shared by every page.
// ============================================================================

import { renderNavigation } from "./navigation.js";
import { renderFooter } from "./components.js";
import { initTheme } from "./theme.js";

// Order matters: the navigation creates the theme switch, so build it
// before initTheme() looks for it.
renderNavigation();
renderFooter();
initTheme();