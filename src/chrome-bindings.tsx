import { defineChromeBindings } from "@takazudo/zudo-doc/chrome-bindings";
import type { SidebarDefinition } from "@takazudo/zudo-doc/sidebar-utils";

// Keep native ordering and limit Broaden to the active header section.
const section = (): SidebarDefinition => ({ items: [], scopeRoot: "configured" });

export const chromeBindings = defineChromeBindings({
  sidebarsConfig: {
    "getting-started": section(),
    architecture: section(),
    "rust-backend": section(),
    frontend: section(),
    "dev-server": section(),
    deployment: section(),
    mobile: section(),
    recipes: section(),
    claude: section(),
  },
});
