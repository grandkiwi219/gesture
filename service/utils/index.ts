import { documentUrlPatterns } from "service/contextMenu/context-menu-types";

export function sendCsMsg(tabId: number, msg: ContentMessage) {
    chrome.tabs.sendMessage(tabId, msg).catch(() => {});
}

export async function sendAllCsMsg(message: ContentMessage) {
    const tabs = await chrome.tabs.query({
        url: documentUrlPatterns,
        discarded: false,
    });

    await Promise.allSettled(
        tabs.map(tab =>
            tab.id ? chrome.tabs.sendMessage(tab.id, message).catch(() => {}) : null
        )
    );
    await chrome.runtime.sendMessage(message).catch(() => {});
}

export function isUserScriptsAvailable() {
    try {
        // Method call which throws if API permission or toggle is not enabled.
        chrome.userScripts.getScripts();
        return true;
    } catch {
        // Not available.
        return false;
    }
}
