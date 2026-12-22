import { variable } from "src/main/variable";
import { decideScrollableEl, excludePaper, findScrollable } from "./supports";
import { messages } from "service/msg/message-types";
import { sendBgMsg } from "../utils/utils";


export const scripts = {
    /* page */

    next_page: {
        key: 'next_page',
        description: '다음 페이지',
        script: function() {
            history.forward();
        }
    },

    previous_page: {
        key: 'previous_page',
        description: '이전 페이지',
        script: function() {
            history.back();
        }
    },

    /* scroll */

    go_to_up: {
        key: 'go_to_up',
        description: '맨 위로',
        script: function() {
            
            let scrollable_el = decideScrollableEl();

            scrollable_el.scroll({
                top: 0,
                behavior: 'instant'
            });
        }
    },

    go_to_up_120: {
        key: 'go_to_up_120',
        description: '살짝 위로',
        script: function() {

            let scrollable_el = decideScrollableEl();

            scrollable_el.scrollBy({
                top: -120,
                behavior: 'instant'
            });
        }
    },

    go_to_down: {
        key: 'go_to_down',
        description: '맨 아래로',
        script: function() {
            
            let scrollable_el = decideScrollableEl();

            scrollable_el.scroll({
                top: scrollable_el.scrollHeight,
                behavior: 'instant'
            });
        }
    },

    go_to_down_120: {
        key: 'go_to_down_120',
        description: '살짝 아래로',
        script: function() {
            
            let scrollable_el = decideScrollableEl();

            scrollable_el.scrollBy({
                top: 120,
                behavior: 'instant'
            });
        }
    },

    go_to_left: {
        key: 'go_to_left',
        description: '맨 왼쪽으로',
        script: function() {

            let scrollable_el = decideScrollableEl('x');

            scrollable_el.scroll({
                left: 0,
                behavior: 'instant'
            });
        }
    },

    go_to_left_120: {
        key: 'go_to_left_120',
        description: '살짝 왼쪽으로',
        script: function() {

            let scrollable_el = decideScrollableEl('x');

            scrollable_el.scroll({
                left: -120,
                behavior: 'instant'
            });
        }
    },

    go_to_right: {
        key: 'go_to_right',
        description: '맨 오른쪽으로',
        script: function() {
            
            let scrollable_el = decideScrollableEl('x');

            scrollable_el.scroll({
                left: scrollable_el.scrollWidth,
                behavior: 'instant'
            });
        }
    },

    go_to_right_120: {
        key: 'go_to_right_120',
        description: '살짝 오른쪽으로',
        script: function() {

            let scrollable_el = decideScrollableEl('x');

            scrollable_el.scroll({
                left: 120,
                behavior: 'instant'
            });
        }
    },

    /* tab */

    new_tab: {
        key: 'new_tab',
        description: '새 탭 열기',
        script: async function() {
            const msg: BgMsg = {
                type: messages.tabs,
                state: 'create'
            }
            sendBgMsg(msg);
        }
    },

    close_tab: {
        key: 'close_tab',
        description: '탭 닫기',
        script: async function() {
            const msg: BgMsg = {
                type: messages.tabs,
                state: 'remove'
            }
            sendBgMsg(msg);
        }
    },

    refresh_tab: {
        key: 'refresh_tab',
        description: '새로고침',
        script: function() {
            location.reload();
        }
    },

    restore_tab: {
        key: 'restore_tab',
        description: '최근 탭 복원',
        script: function() {
            const msg: BgMsg = {
                type: messages.tabs,
                state: 'restore'
            }
            sendBgMsg(msg);
        }
    },

    focus_left_tab: {
        key: 'focus_left_tab',
        description: '왼쪽 탭으로 이동',
        script: function() {
            const msg: BgMsg = {
                type: messages.tabs,
                state: 'focus',
                data: {
                    direction: 'left',
                    pages: 1
                }
            }
            sendBgMsg(msg);
        }
    },

    focus_right_tab: {
        key: 'focus_right_tab',
        description: '오른쪽 탭으로 이동',
        script: function() {
            const msg: BgMsg = {
                type: messages.tabs,
                state: 'focus',
                data: {
                    direction: 'right',
                    pages: 1
                }
            }
            sendBgMsg(msg);
        }
    },

    move_left_tab: {
        key: 'move_left_tab',
        description: '탭을 왼쪽으로 이동',
        script: function() {
            const msg: BgMsg = {
                type: messages.tabs,
                state: 'move',
                data: -1
            }
            sendBgMsg(msg);
        }
    },

    move_right_tab: {
        key: 'move_right_tab',
        description: '탭을 오른쪽으로 이동',
        script: function() {
            const msg: BgMsg = {
                type: messages.tabs,
                state: 'move',
                data: 1
            }
            sendBgMsg(msg);
        }
    },

    /* window */

    new_window: {
        key: 'new_window',
        description: '새 창 열기',
        script: async function() {
            const msg: BgMsg = {
                type: messages.windows,
                state: 'create'
            }
            sendBgMsg(msg);
        }
    },
    
    new_secret_window: {
        key: 'new_secret_window',
        description: '새 시크릿 창 열기',
        script: async function() {
            const msg: BgMsg = {
                type: messages.windows,
                state: 'create',
                data: {
                    secret: true
                }
            }
            sendBgMsg(msg);
        }
    },

    minimized_window: {
        key: 'minimized_window',
        description: '창 최소화',
        script: function() {
            const msg: BgMsg = {
                type: messages.windows,
                state: 'minimized'
            }
            sendBgMsg(msg);
        }
    },

    maximized_window: {
        key: 'maximized_window',
        description: '창 최대화',
        script: function() {
            const msg: BgMsg = {
                type: messages.windows,
                state: 'maximized'
            }
            sendBgMsg(msg);
        }
    },

    fullscreen_window: {
        key: 'fullscreen_window',
        description: '전체화면',
        script: function() {
            const msg: BgMsg = {
                type: messages.windows,
                state: 'fullscreen'
            }
            sendBgMsg(msg);
        }
    },

} satisfies Record<string, Script>;
