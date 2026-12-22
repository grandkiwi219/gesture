type AlertType = 'error' | 'warn' | 'dev';

interface Alert {
    type?: AlertType;
    msg: string | undefined;
}

type JoinedDirections = string;

interface SettingGestureBase extends Gesture {
    type?: GestureType | null;
    script?: string | null;
    custom_script?: string | null;
}

interface SettingGestureEditMode extends SettingGestureBase {
    mode: 'edit';
    key: JoinedDirections;
}

interface SettingGestureGenerateMode extends SettingGestureBase {
    mode?: 'generate'
}

type SettingGesture = SettingGestureGenerateMode | SettingGestureEditMode;
