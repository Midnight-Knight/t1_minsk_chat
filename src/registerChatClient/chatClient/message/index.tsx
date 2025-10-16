import classNames from 'classnames';
import "./message.scss";

interface Props {
    typeMessage: 'system' | 'support' | 'user' | 'error';
    message: string,
    button: null | {
        text: string,
        onClick: () => void,
    },
}

const authorType: Record<string, string> = {
    'system': 'Система',
    'support': 'Оператор',
    'user': 'Клиент (вы)',
    'error': 'Ошибка'
}

const styleType: Record<string, string> = {
    'system': "MessageOperatorOrSystem",
    'support': "MessageOperatorOrSystem",
    'user': "MessageUser",
    'error': "MessageError"
}

export default function Message({typeMessage, message, button}:Props) {
    return (
        <div className={classNames("Message", styleType[typeMessage])}>
            <h3>{authorType[typeMessage]}</h3>
            <p>{message}</p>
            {button && (<button onClick={() => button.onClick}>
                {button.text}
            </button>)}
        </div>
    )
}