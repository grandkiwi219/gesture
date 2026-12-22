import { memo, useContext, useEffect, useRef } from "react";
import { SettingComponent, SettingSetter, SettingSetterInSetting, SettingState, SettingStateInSetting } from "./Setting";
import { styling } from "page/utils/styling";
import utils from "page/utils/utils";
import { GS_desc_msg } from "page/page/components/GestureDisplay";
import Input, { pleaseInput } from "./Input";


function SettingDescSetups({ setState }: { setState: (value: React.SetStateAction<boolean>) => void }) {

    const naming = useRef<HTMLInputElement | null>(null);

    const setSetting = useContext(SettingSetter);
    const setting = useContext(SettingState);

    return (
        <>

            <Input id='name-changing-input' ref={naming}
                style={{ width: '80%' }}
                value={setting?.description}
                placeholder='설명 추가'
                onKeyDownCase={e => {
                    switch (e.key) {
                        case 'Enter':
                            if (e.currentTarget.value) {

                                setSetting(s => {
                                    return { ...s, description: naming.current!.value }
                                });

                                utils.showAlert({ msg: `"${setting?.description}"에서 "${naming.current!.value}"로 변경됩니다.` });
                                setState(false);
                            }
                            else {
                                pleaseInput(GS_desc_msg, e.currentTarget);
                            }
                            break;

                        default:
                            break;
                    }
                }}
            />

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '15px'
            }}>
                <button className='opacity display'
                    style={{
                        backgroundColor: 'var(--background-color)'
                    }}
                    onClick={() => {
                        if (!naming.current) return;

                        if (naming.current.value) {

                            setSetting(s => {
                                return { ...s, description: naming.current!.value }
                            });

                            utils.showAlert({ msg: `"${setting?.description}"에서 "${naming.current!.value}"로 변경됩니다.` });
                            setState(false);
                            return;
                        }
                        
                        pleaseInput(GS_desc_msg, naming.current);
                    }}
                >
                    변경
                </button>

                <button className='opacity display'
                    style={{
                        backgroundColor: 'var(--background-color)'
                    }}
                    onClick={() => {
                        setState(false);
                    }}
                >
                    취소
                </button>
            </div>

        </>
    );
}

const SettingDescWindowStyle = memo(function() {
    return (
        <style>
            {styling('#setting-desc-window-wrapper', {
                maxWidth: '400px',
                minWidth: '300px',
                width: '80%',

                // maxHeight: '150px',
                // minHeight: '150px',
                height: '150px',

                backgroundColor: 'var(--background-color)',
                borderRadius: '20px',
                boxShadow: '0px 0px 8px var(--box-shadow-color)',

                overflow: 'hidden',

                userSelect: 'none',

                opacity: '0',

                transform: 'translateY(20px)',

                transition: 'transform .12s, opacity .12s'
            })}
            
            {styling('#setting-desc-window-wrapper.active', {
                opacity: '1',

                transform: 'translateY(0)'
            })}

            {styling('#setting-desc-window', {
                width: '100%',
                height: '100%',

                backgroundColor: 'var(--background-color-hover)',

                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',

                gap: '10px',
            })}
        </style>
    );
});

function SettingWindow({ setState }: { setState: (value: React.SetStateAction<boolean>) => void }) {

    const setting = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function escapeSettingDescWindow(e: KeyboardEvent) {
            if (e.altKey || e.shiftKey || e.ctrlKey || e.metaKey) return;

            if (e.key == 'Escape') {
                setState(false);
                e.preventDefault();
                e.stopPropagation();
            }
        }

        window.addEventListener('keydown', escapeSettingDescWindow, true);

        // document.documentElement.classList.add('fix');

        void async function () {
            await utils.setDelay(0);
            setting.current!.className = 'active';
        }();

        return () => {
            window.removeEventListener('keydown', escapeSettingDescWindow, true);
            document.documentElement.classList.remove('fix');
        }
    }, []);

    return (
        <div ref={setting} id="setting-desc-window-wrapper">
            <div id="setting-desc-window">
                <SettingDescSetups setState={setState} />
            </div>
        </div>
    );
}

export function SettingDesc() {

    const state = useContext(SettingStateInSetting);
    const setState = useContext(SettingSetterInSetting);

    return (
        <SettingComponent state={state} setState={setState}>
            <SettingDescWindowStyle />
            <SettingWindow setState={setState} />
        </SettingComponent>
    );
}