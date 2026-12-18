interface PipeCustomEvent {
    isTrusted: boolean;
    button: number;
    buttons: number;
    clientX: number;
    clientY: number;
}

type PipeMsgEvent = (
    {
        credit: string;
    }
    | {
        credit: string;
        event: string;
        detail?: PipeCustomEvent;
    } 
) & Record<string, any>;

