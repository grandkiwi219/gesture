import { variable } from "src/main/variable";
import { pipe_cm_event, pipe_cm_msg_event, pipe_connection_failure, pipe_connection_success, pipe_connection_verification, pipe_event, pipe_msg_event } from "./event";
import consts, { exe_cleanup_event, exe_event } from "src/main/consts";
import { measureDistanceSq } from "src/main/utils/decider";
import { startDrawing } from "src/main/drawing";
import { exitReset } from "src/main/process";
import { mouseDown, mouseUp } from "src/main/event";
import { sendAcknowledgeContextMenu, sendIgnoreContextMenu, sendToTopACM, sendToTopICM } from "src/main/pipeMessages";
import { getMsg, postMsg } from "src/main/utils/utils";
import logger from "src/main/utils/logger";
import { options } from "src/main/enum";
import { findWTIE, verifyWTIE } from "src/main/event/pipeMessage";

void function main() {

    let cached_WTIE: WindowTopIndependentElement | undefined = undefined;

    let verification_pipe = false;

    const messageProcessing = (event: MessageEvent) => {
        
        const data = getMsg(event.data);

        if (!data) return;

        switch (data.credit) {
            case pipe_msg_event: {
                let WTIE: WindowTopIndependentElement | undefined = verifyWTIE(event);

                if (!WTIE) {
                    let foundWTIE = findWTIE(event);
    
                    cached_WTIE = foundWTIE;
    
                    if (foundWTIE) {
                        WTIE = foundWTIE;
                    }
                    else return;
                }

                const clientRect = WTIE.getBoundingClientRect();

                const cleanup_detail: PipeCustomEvent = {
                    ...data.detail,
                    clientX: data.detail.clientX + clientRect.x,
                    clientY: data.detail.clientY + clientRect.y
                };

                window.parent.postMessage(
                    {
                        credit: pipe_msg_event,
                        event: data.event,
                        detail: cleanup_detail
                    } as PipeMsgEvent,
                '*');
                return;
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

            case pipe_connection_failure: {
                if (verification_pipe === true) return;

                window.removeEventListener('message', messageProcessing);
                window.dispatchEvent(new CustomEvent(exe_event));
                return;
            }

            case pipe_connection_success: {
                window.dispatchEvent(new CustomEvent(exe_cleanup_event));
                verification_pipe = true;
                return;
            }

            default: return;
        }
    };
    window.addEventListener('message', messageProcessing);

    postMsg(window.top, { // if this pipe is shadow's child or etc.'s child, this pipe receive 'pipe_connection_failure' 
        credit: pipe_connection_verification
    });



    const reset_options: ExitReset = {
        execution: sendToTopACM
    };

    variable.mouseMove = pipeMouseMove;

    window.addEventListener('mousedown', event => {
        if (!event.isTrusted) return;

        sendData(event, pipe_event.mousedown);

        mouseDown(event, { reset_options });
    }, true);

    window.addEventListener('mouseup', event => {
        if (!event.isTrusted) return;

        sendData(event, pipe_event.mouseup);

        mouseUp(event, { run: false, reset_options });
    }, true);

    function pipeMouseMove(event: MouseEvent) {
        if (!event.isTrusted) return;
        
        sendData(event, pipe_event.mousemove);

        accessStarting(event, sendToTopICM);
    }

    function accessStarting(event: MouseEvent, callback: (() => void)) {
        if (!variable.executing) return;

        if (event.buttons !== 2) {
            exitReset(reset_options);
            return;
        }

        const distance = measureDistanceSq(event);

        if (!variable.starting) {
            if (distance > options.range.start**2) {

                variable.starting = true;

                variable.drawing_store.target = window;

                startDrawing();

                callback();
            }
            else {
                variable.position.set(event.clientX, event.clientY);
            }
        }
    }

    function sendData(event: MouseEvent, event_name: string) {
        postMsg(window.parent, {
            credit: pipe_msg_event,
            event: event_name,
            detail: {
                isTrusted: event.isTrusted,
                button: event.button,
                buttons: event.buttons,
                clientX: event.clientX,
                clientY: event.clientY
            }
        });
    };
}();
