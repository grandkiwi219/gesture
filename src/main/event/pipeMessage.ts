import { pipe_cm_event, pipe_cm_msg_event, pipe_connection_failure, pipe_connection_success, pipe_connection_verification, pipe_event, pipe_msg_event } from "src/pipe/event";
import { variable } from "../variable";
import { mouseDown } from "./mouseDown";
import { mouseUp } from "./mouseUp";
import { sendAcknowledgeContextMenu, sendIgnoreContextMenu } from "../pipeMessages";
import { getMsg, postMsg } from "../utils/utils";
import logger from "../utils/logger";
import { isFirefox } from "src/isBrowser";

let cached_WTIE: WindowTopIndependentElement | undefined = undefined;

export function verifyWTIE(event: MessageEvent) {
    return cached_WTIE?.contentWindow === event.source
                ? cached_WTIE
                : undefined;
}

export function findWTIE(event: MessageEvent) {
    for (const el of document.getElementsByTagName('iframe')) {
        if (el.contentWindow === event.source) {
            return el;
        }
    }

    for (const el of document.getElementsByTagName('frame')) {
        if (el.contentWindow === event.source) {
            return el;
        }
    }

    return undefined;
}

export function pipeMessage(event: MessageEvent) {
    
    const data = getMsg(event.data);
    
    if (!data) return;

    switch (data.credit) {
        case pipe_msg_event: {

            let WTIE: WindowTopIndependentElement | undefined = verifyWTIE(event);

            // findWTIE: 
            if (!WTIE) {
                let foundWTIE = findWTIE(event);

                cached_WTIE = foundWTIE;

                if (foundWTIE) {
                    WTIE = foundWTIE;
                }
                else return;

                /* for (const el of document.getElementsByTagName('iframe')) {
                    if (el.contentWindow === event.source) {
                        WTIE = cached_WTIE = el;
                        break findWTIE;
                    }
                }

                for (const el of document.getElementsByTagName('frame')) {
                    if (el.contentWindow === event.source) {
                        WTIE = cached_WTIE = el;
                        break findWTIE;
                    }
                }

                cached_WTIE = undefined;
                return; */
            }

            const clientRect = WTIE.getBoundingClientRect();

            const cleanup_detail: PipeCustomEvent = {
                ...data.detail,
                clientX: data.detail.clientX + clientRect.x,
                clientY: data.detail.clientY + clientRect.y
            };

            switch (data.event) {
                case pipe_event.mousemove:
                    if (variable.mouseMove) (variable.mouseMove as (ev: PipeCustomEvent) => void)(cleanup_detail);
                    return;

                case pipe_event.mousedown:
                    mouseDown(cleanup_detail, { use_mouse_move: isFirefox });
                    return;

                case pipe_event.mouseup:
                    mouseUp(cleanup_detail);                
                    return;

                default: return;
            }
        }

        case pipe_cm_msg_event: {

            switch (data.event) {
                case pipe_cm_event.ignore: {
                    sendIgnoreContextMenu();
                    return;
                }

                case pipe_cm_event.acknowledge: {
                    sendAcknowledgeContextMenu();
                    return;
                }
                
                default: return;
            }
        }

        case pipe_connection_verification: {
            let foundWTIE = findWTIE(event);

            if (foundWTIE) {
                postMsg(event.source as Window, {
                    credit: pipe_connection_success
                });

                return;
            }
            
            postMsg(event.source as Window, {
                credit: pipe_connection_failure
            });

            return;
        }

        default: return;
    }
}
