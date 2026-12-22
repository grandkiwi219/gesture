
export function randomCode(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let str = '';

    for (let i = 0; i < length; i++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return str;
}


const codeStore = new Map<string, string>();

export function generateCode(script: string) {
    const code = randomCode();

    codeStore.set(code, script);

    return code;
}

export function deleteCode(code: string) {
    codeStore.delete(code);
}

export function validationCode(script: string, code: string) {
    if (codeStore.get(code) === script) {
        codeStore.delete(code);
        return true;
    }
    return false;
}
