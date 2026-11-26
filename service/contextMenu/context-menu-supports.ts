import { regex } from "src/main/direction";
import { context_menu_data, allowedProtocols } from "./context-menu-types";
import { bg_variable } from "service/variable";


let lastIgnoreState: boolean | null = null;

export function isPositiveUrl(url: string) {
    return allowedProtocols.some(p => url.startsWith(p));
}

export function setIgnore_this_site_title(ignore: boolean) {
    return ignore ? '이 사이트에서 사용하기' : '이 사이트에서 무시하기' ;
}

export function updateIgnore_this_site_title(ignore: boolean) {

    if (lastIgnoreState === ignore) return;

    lastIgnoreState = ignore;

    chrome.contextMenus
        .update(context_menu_data.ignore_this_site.id!, { title: setIgnore_this_site_title(ignore) })
        .catch(() => {
            lastIgnoreState = null;
        });
}

export function decideIgnore_this_site_title(url: string | null | undefined) {

    if (typeof url != 'string') {
        updateIgnore_this_site_title(false);
        return;
    }

    if (isPositiveUrl(url)) {

        const host = url.match(regex.host);
    
        if (host && bg_variable.sites.includes(host[0])) {
            updateIgnore_this_site_title(true);
            return;
            // return { state: true, host: host };
        }
        updateIgnore_this_site_title(false);
        // return { state: true, host: host };
    }
}

export function setIgnore_this_site_set(result: string[] | undefined | unknown) {
    if (!result || !Array.isArray(result)) {
        return;
        // return false;
    }
    bg_variable.sites = result;
    // return true;
}
