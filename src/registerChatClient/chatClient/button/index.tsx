import classNames from "classnames";
import "./button.scss";

interface Props {
    text: string;
    type: 'normal' | 'error';
    onClick: () => void;
    disabled: boolean;
}

const styleType: Record<string, string> = {
    "normal": "BlueButton",
    "error": "RedButton"
}

export default function Button({text, type, onClick, disabled}:Props) {
    return (
        <button disabled={disabled} onClick={() => onClick()} className={classNames("Button", styleType[type])}>
            {text}
        </button>
    )
}