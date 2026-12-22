import { createContext, useState } from "react";
import { SettingScript } from "./SettingScript";
import { SettingDesc } from "./SettingDesc";

export const SettingState = createContext<SettingGesture | null>(null);
export const SettingSetter = createContext<((value: React.SetStateAction<SettingGesture | null>) => void)>(() => {});

export function SettingControl({ children }: Props) {

    const [state, setState] = useState<SettingGesture | null>(null);

    return (
        <SettingSetter value={setState}>
            <SettingState value={state}>
                {children}
            </SettingState>
        </SettingSetter>
    );
}

export const SettingStateInSetting = createContext<boolean>(false);
export const SettingSetterInSetting = createContext<((value: React.SetStateAction<boolean>) => void)>(() => {});

export function SettingControlInSetting({ children }: Props) {

    const [state, setState] = useState<boolean>(false);

    return (
        <SettingSetterInSetting value={setState}>
            <SettingStateInSetting value={state}>
                {children}
            </SettingStateInSetting>
        </SettingSetterInSetting>
    );
}

export type SettingSetStateType = SettingGesture | boolean | ((prevState: SettingGesture) => SettingGesture);
export type SettingSetState = (value: SettingSetStateType) => void;

export function SettingBackground({ setState }: { setState: SettingSetState |  React.SetStateAction<any> }) {
    return <div
        style={{
            width: '100dvw',
            height: '100dvh',

            backgroundColor: 'rgba(0, 0, 0, 0.25)',

            position: 'fixed',
            top: '0',
            left: '0',
        }}
        onClick={event => {
            if (event.target != event.currentTarget) return;
            setState(false);
        }}
    ></div>
}

export function SettingComponent<S>({ children, state, setState }: { children: React.ReactNode, state: S, setState: (value: React.SetStateAction<S>) => void | SettingSetState }) {
    return (
        <div style={state! ? {
            width: '100dvw',
            height: '100dvh',

            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            position: 'fixed',
            top: '0',
            left: '0',

            zIndex: 100000
        } : {
            display: 'none',

            position: 'fixed',
            top: '0',
            left: '0'
        }}>
        {
            state!
                ? <>
                    <SettingBackground setState={setState}></SettingBackground>
                    {children}
                </>
                : null
        }
        </div>
    );
}

export default function() {

    return (
        <SettingControlInSetting>
            <SettingScript />
            <SettingDesc />
        </SettingControlInSetting>
    );
}