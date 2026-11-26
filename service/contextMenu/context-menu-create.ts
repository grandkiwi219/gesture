import { context_menu_data } from "./context-menu-types";

export async function createContextMenu(details?: chrome.runtime.InstalledDetails): Promise<void> {
    await chrome.contextMenus.removeAll();
    Object.values(context_menu_data).forEach(data => {
        chrome.contextMenus.create(data);
    });
}
