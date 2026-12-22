import { createContext, memo, useContext, useEffect, useRef, useState } from "react";
import CodeEditor from '@uiw/react-textarea-code-editor';

import { storage_area, storage_keys } from "src/main/consts";

import { variable } from "src/main/variable";
import { scripts } from "src/main/scripts";
import { is138orMore } from "src/isVersion";

import std from "page/std";
import utils from "page/utils/utils";
import { styling } from "page/utils/styling";
import { decideWarnEffect, decideWarnState } from "page/utils/decider";

import { MdHeight, MdOutlineOpenInNew } from "react-icons/md";
import { SettingComponent, SettingSetState, SettingSetStateType, SettingSetter, SettingSetterInSetting, SettingState, SettingStateInSetting } from "./Setting";


let cached_custom_script = '';

function SettingScriptContent({ state, setState }: { state: SettingGesture, setState: SettingSetState }) {
    return (
        <div style={{
            width: '100%',
            height: '100%',

            padding: '10px 10px',

            display: 'flex',
            flexDirection: 'column',

            overflowX: 'hidden',
            overflowY: 'auto'
        }}>
            {Object.values(scripts).map(script => {
                return (
                    <button
                        style={{
                            width: '100%',
                            height: 'fit-content',

                            padding: '15px 15px',

                            borderRadius: '5px',

                            backgroundColor: state.script == script.key ? 'var(--background-color-active)' : '',

                            cursor: 'pointer'
                        }}
                        onClick={() => {
                            setState(s => {
                                s.type = 'script';
                                s.script = script.key;
                                return { ...s };
                            });
                        }}
                    >
                        {script.description}
                    </button>
                );
            })}
        </div>
    );
}

function SettingCustomScriptWarn() {

    const id = 'setting-custom-script-warn';

    return (
        <>
            <style>
                {styling(`#${id} *`, {
                    color: 'white'
                })}

                {styling(`#${id} > div`, {
                    padding: '5px 20px',
                    wordBreak: 'keep-all'
                })}

                {styling(`#${id} a`, {
                    textDecoration: 'underline',

                    transition: 'opacity var(--transition-speed)',

                    cursor: 'pointer'
                })}

                {styling(`#${id} a:hover`, {
                    opacity: '60%',
                })}
            </style>
            <div id={id} style={{
                width: '100%',
                height: '20%',
    
                backgroundColor: 'rgb(255, 55, 55)',

                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}>
                <div>
                    사용자 지정 스크립트를 사용하기 위해서는 {is138orMore ? '사용자 스크립트 허용이 필요합니다.' : '개발자 모드가 켜져 있어야 합니다.'}
                </div>
                <div>
                    {is138orMore
                    ? <>
                        <a onClick={() => {
                            chrome.tabs.create({ url: `chrome://extensions/?id=${location.host}` });
                        }} target="_blank">
                            <MdOutlineOpenInNew />&nbsp;사용자 스크립트 허용
                        </a>
                        으
                    </>
                    : <a onClick={() => {
                        chrome.tabs.create({ url: 'chrome://extensions/' });
                    }} target="_blank">
                        <MdOutlineOpenInNew />&nbsp;확장 프로그램 관리
                    </a>
                    }
                    로 가서 설정해주시길 바랍니다.
                </div>
                <div>
                    <a href={std.document.doc + (is138orMore ? '' : '#'+std.document.on_developer_mode)} target="_blank">
                        <MdOutlineOpenInNew />&nbsp;만약 안내가 필요하시다면 이 곳을 눌러 확인하시길 바랍니다.
                    </a>
                </div>
            </div>
        </>
    );
}

function SettingCustomScriptContent({ state, setState }: { state: SettingGesture, setState: SettingSetState }) {

    const theme = localStorage.getItem('theme') == 'dark' ? 'dark' : 'light';
    
    const [warnState, setWarnState] = useState<boolean>(decideWarnState());

    useEffect(() => {
        return new decideWarnEffect(warnState, setWarnState).execute();
    });

    return (
        <div style={{
            width: '100%',
            height: '100%',
            overflow: 'auto'
        }}>
            {
                warnState
                ? <SettingCustomScriptWarn />
                : null
            }
            <div style={{
                width: '100%',
                height: warnState ? '80%' : '100%',
                overflow: 'auto'
            }}>
                <CodeEditor
                    value={state.custom_script || cached_custom_script}
                    language="js"
                    placeholder="사용자 지정 스크립트 작성이 필요합니다."
                    onChange={(evn) => {
                        setState(s => {
                            s.type = 'custom_script';
                            s.custom_script 
                                = cached_custom_script
                                = evn.target.value;
                            return { ...s };
                        });
                    }}
                    padding={15}
                    data-color-mode={theme}
                    style={{
                        fontSize: '14px',
                        minHeight: '100%'
                    }}
                />
            </div>
        </div>
    );
}

const IUCS_id = 'setting-if-use-custom-script';

const SettingIUCSStyle = memo(function() {

    const height = {
        width: .1,
        height: .2
    }

    const width = {
        width: .2,
        height: .15
    }

    const stable = {
        width: .1,
        height: .1
    }

    const transition_opacity = 'opacity .24s ease-in';

    return (
        <style>
            {styling(`#${IUCS_id}`, {
                width: '0',
                height: '0',

                backgroundColor: 'rgb(255, 55, 55)',

                borderRadius: 'var(--paper-border-radius)',

                boxShadow: '0px 0px 8px var(--box-shadow-color)',

                position: 'absolute',
                top: '0',
                left: '50%',
                transform: 'translateY(-110%) translateX(-50%)',

                opacity: '1',

                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',

                overflow: 'hidden',
            })}

            {styling(`#${IUCS_id} *`, {
                color: 'rgba(0, 0, 0, 0)',
                textAlign: 'center',
                wordBreak: 'keep-all'
            })}

            {styling(`#${IUCS_id}.width *`, {
                color: 'white'
            })}

            {styling(`#${IUCS_id} > *`, {
                overflow: 'hidden'
            })}

            {styling(`#${IUCS_id}.height`, {
                height: 'calc(100px + 10px)',

                padding: '10px 24px',

                transition: `padding ${height.width}s linear, height ${height.height}s ease`
            })}

            {styling(`#${IUCS_id}.hide`, {
                opacity: '0',
                
                transition: `padding ${height.width}s linear, height ${height.height}s ease, ${transition_opacity}`
            })}

            {styling(`#${IUCS_id}.width`, {
                width: 'calc(100% + 20px)',
                height: 'calc(100px - 10px)',

                transition: `width ${width.width}s ease, height ${width.height}s ease-in, ${transition_opacity}`
            })}

            {styling(`#${IUCS_id}.stable`, {
                width: '100%',
                height: '100px',
                
                transition: `width ${stable.width}s ease-in, height ${stable.height}s ease-in, ${transition_opacity}`
            })}
        </style>
    );
});

const SettingIfUseCustomScript = memo(function() {

    const { type } = useContext(SettingState)!;

    const setting_csw = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tg = setting_csw.current!;

        if (type != 'custom_script') {
            tg.classList.add('hide');
            (async () => {
                await utils.setDelay(250);
                if (!tg.classList.contains('hide')) return;
                tg.className = '';
            })();
            return;
        }

        const empty = tg.className == '';

        tg.className = '';

        (async () => {
            if (!empty) await utils.setDelay(10);
            tg.classList.add('height');

            await utils.setDelay(200);

            if (!tg.classList.contains('height')) return;
            tg.classList.add('width');

            await utils.setDelay(200);

            if (!tg.classList.contains('width')) return;
            tg.classList.add('stable');
        })();
    }, [type]);

    return (
        <>
            <SettingIUCSStyle />
    
            <div id={IUCS_id} ref={setting_csw}>
                <span style={{
                    fontSize: '16px'
                }}>
                    ※ 경고! ※
                </span>
                <span style={{
                    fontSize: '14px'
                }}>
                    보안 문제에 직면하지 않기 위해 입력하실 코드를 이해할 수 있거나 신뢰할 수 있어야 합니다!
                </span>
            </div>
        </>
    );
});

const std_category: React.CSSProperties = {
    width: '50%',
    height: '100%',

    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    cursor: 'pointer'
}

const std_category_no_active: React.CSSProperties = {
    backgroundColor: 'var(--background-color-hover)',
    color: 'gray'
}

const SettingWindowStyle = memo(function() {
    return (
        <style>
            {styling('#setting-window', {
                maxWidth: '400px',
                minWidth: '300px',
                width: '80%',

                maxHeight: '600px',
                minHeight: '450px',
                height: '60%',

                backgroundColor: 'var(--background-color)',
                borderRadius: '20px',
                boxShadow: '0px 0px 8px var(--box-shadow-color)',

                display: 'flex',
                flexDirection: 'column',

                // overflow: 'hidden',

                userSelect: 'none',

                opacity: '0',

                transform: 'translateY(20px)',

                transition: 'transform .12s, opacity .12s'
            })}
            
            {styling('#setting-window.active', {
                opacity: '1',

                transform: 'translateY(0)'
            })}
        </style>
    );
});

function SettingWindowSelectCategory({ state, setState }: { state: SettingGesture, setState: SettingSetState }) {

    const setStateInSetting = useContext(SettingSetterInSetting);

    return (
        <div style={{
            width: '100%',
            height: '60px',

            display: 'flex',
            flexDirection: 'row',
        }}>
            <div
                style={{
                    ...std_category,
                    borderTopLeftRadius: 'var(--paper-border-radius)',
                    ...(state.type != 'custom_script' ? {} : std_category_no_active),
                }}
                onClick={() => {
                    if (state.type != 'custom_script') return;
                    setState((s) => {
                        s.type = 'script';
                        return { ...s };
                    });
                }}
            >
                <span>내장 스크립트</span>
            </div>

            <div
                style={{
                    ...std_category,
                    borderTopRightRadius: state.mode === 'edit' ? 0 : 'var(--paper-border-radius)',
                    ...(state.type == 'custom_script' ? {} : std_category_no_active),
                }}
                onClick={() => {
                    if (state.type == 'custom_script') return;
                    setState((s) => {
                        s.type = 'custom_script';
                        return { ...s };
                    });
                }}
            >
                <span>사용자 지정 스크립트</span>
            </div>

            {state.mode === 'edit' ? <div
                style={{
                    ...std_category,
                    borderTopRightRadius: 'var(--paper-border-radius)',
                }}
                onClick={() => {
                    setStateInSetting(true);
                }}
            >
                <span>설명 변경</span>
            </div> : null}
        </div>
    );
}

function SettingWindowConfirm({ state, setState }: { state: SettingGesture, setState: SettingSetState }) {

    async function generateMode() {
        try {
            const data = await chrome.storage[storage_area].get([storage_keys.store]);

            if (!Array.isArray(data[storage_keys.store])) {
                throw new TypeError('스토어의 형식이 배열이 아닙니다.');
            }

            const cmd_key = variable.directions.data.join('');

            await chrome.storage[storage_area].set({
                [storage_keys.store]: [...(data[storage_keys.store] as string[]), cmd_key],
                [cmd_key]: {
                    type: state.type || 'script',
                    script: state.type === 'custom_script' ? state.custom_script : state.script,
                    gesturePainting: state.gesturePainting,
                    description: state.description,
                },
            });

            utils.showAlert({ msg: `"${state.description}"(이)가 추가되었습니다.` });

            window.dispatchEvent(new Event(std.event.command_added));

            setState(true);
        } catch (error) {
            console.error(error);

            utils.showAlert({
                type: 'error',
                msg: `"${state.description}"(을)를 추가하는 도중 오류가 발생했습니다.`,
            });
        }
    }

    async function editMode() {
        try {
            const data = {
                type: state.type || 'script',
                script: (state.type === 'custom_script' ? state.custom_script : state.script) || '',
                gesturePainting: (state as SettingGestureEditMode).gesturePainting,
                description: state.description,
            }

            const key = (state as SettingGestureEditMode).key;

            const origin_data = await chrome.storage[storage_area].get([key]);
            const keys_data = origin_data[key] as Gesture;

            if (
                data.type === keys_data.type 
                && data.script === keys_data.script 
                && data.description === keys_data.description
            ) {
                utils.showAlert({
                    msg: '기존이랑 동일하여 유지합니다.',
                });

                setState(false);
                return;
            }

            await chrome.storage[storage_area].set({
                [key]: data,
            });

            utils.showAlert({ msg: `"${state.description}"(이)가 변경되었습니다.` });

            setState(true);

            variable.command_store.set(key, data);

            window.dispatchEvent(new Event(std.event.command_loaded));
        } catch (error) {
            console.error(error);

            utils.showAlert({
                type: 'error',
                msg: `"${state.description}"(을)를 변경하는 도중 오류가 발생했습니다.`,
            });
        }
    }

    return (
        <button
            style={{
                padding: '10px 24px',
            }}
            onClick={async (event) => {
                if (state.type === 'custom_script') {
                    if (!state.custom_script) {
                        utils.showAlert({
                            type: 'error',
                            msg: '사용자 지정 스크립트를 작성하셔야 합니다.',
                        });
                        return;
                    }
                }
                else if (!state.script) {
                    utils.showAlert({
                        type: 'error',
                        msg: '스크립트를 선택하셔야 합니다.',
                    });
                    return;
                }

                if (state.mode === 'edit') {
                    editMode();
                }
                else {
                    generateMode();
                }
            }}
        >
            {state.mode === 'edit' ? '변경' : '확인'}
        </button>
    );
}

function SettingWindow({ state, setState }: { state: SettingGesture, setState: SettingSetState }) {

    const setting = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function escapeSettingWindow(e: KeyboardEvent) {
            if (e.altKey || e.shiftKey || e.ctrlKey || e.metaKey) return;

            if (e.key == 'Escape')
                setState(false);
        }

        window.addEventListener('keydown', escapeSettingWindow);

        document.documentElement.classList.add('fix');

        void async function () {
            await utils.setDelay(0);
            setting.current!.className = 'active';
        }();

        return () => {
            window.removeEventListener('keydown', escapeSettingWindow);
            document.documentElement.classList.remove('fix');
        }
    }, []);

    return (
        <div ref={setting} id="setting-window">

            <SettingWindowSelectCategory state={state} setState={setState} />

            {state.type == 'custom_script' ? <SettingCustomScriptContent state={state} setState={setState} /> : <SettingScriptContent state={state} setState={setState} />}

            <div style={{
                width: '100%',
                height: '60px',

                padding: '0 60px',

                display: 'flex',
                flexDirection: 'row'
            }}>
                <div style={{
                    width: '50%',

                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <SettingWindowConfirm state={state} setState={setState} />
                </div>

                <div style={{
                    width: '50%',

                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <button
                        style={{
                            padding: '10px 24px'
                        }}
                        onClick={() => {
                            setState(false);
                        }}
                    >취소</button>
                </div>
            </div>

            <SettingIfUseCustomScript />

        </div>
    );
}

export function SettingScript() {

    const state = useContext(SettingState);
    const setState = useContext(SettingSetter);

    function enhancedSetState(value: SettingSetStateType) {

        if (typeof value === 'boolean') {
            if (value)
                cached_custom_script = '';

            (value as unknown as null) = null;
        }

        setState(value as unknown as SettingGesture | null);
    }

    return (
        <SettingComponent state={state} setState={setState}>
            <SettingWindowStyle />
            <SettingWindow state={state!} setState={enhancedSetState} /> 
        </SettingComponent>
    );
}
