import { credits } from "src/repeater/msg/message-type";
import { scripts } from "../scripts";
import logger from "../utils/logger";
import { validationCode } from "../utils/internalScriptValidation";

/**
 * @description 커스텀 스크립트가 리피터를 통해서 실행될 때, 그 안에서 내장 스크립트들을 사용할 수 있게 하기 위해 만든 것. 
 */
export function scriptMessage(event: Event) {
    const data = (event as CustomEvent).detail;

    if (!data.credit || typeof data.script !== 'string') return;

    switch (data.credit) {
        case credits.script_message:
            scriptMessageRun(data.script, data.code);
            break;

        default:
            break;
    }

    return;
}

export function scriptMessageRun(script: string, code: string) {

    if (validationCode(script, code)) {

        const result_script = scripts[script as keyof typeof scripts];

        if (result_script) {
            try {
                result_script?.script();
            } catch (error) {
                logger.error(error);
            }
        }
        else logger.error('This is a non-existent built-in script.');
    }
    else logger.warn('Receipt of an unverified script -> ' + script + `(${code})`);
}
