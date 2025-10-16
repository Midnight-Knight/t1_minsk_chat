import "./chatClient.scss";
import {useState} from "react";
import Message from "./message";
import classNames from "classnames";
import Button from "./button";

interface Props {
    url: string;
    disabled: boolean;
    callback: ((data: {accuracy: number, audience: string, category: string, subCategory: string, priority: string, question: string, answer: string, id: string}[]) => void) | null;
}

interface Message {
    typeMessage: 'system' | 'support' | 'user' | 'error';
    message: string;
}

export default function ChatClient({url, disabled, callback}:Props) {
    const [text, setText] = useState("");
    const [isActive, setIsActive] = useState(false);
    const [message, setMessage] = useState<Message[]>([{typeMessage: 'system', message: 'Здравствуйте, я Smart Support - умная поддержка нового поколения. Напишите мне, и я вместе с оператором постараюсь вам помочь.'}]);
    const [disabledLoading, setDisabledLoading] = useState<boolean>(false);

    const sendMessage = async () => {
        setDisabledLoading(true);
        setMessage((prevState) => [...prevState, {typeMessage: 'user', message: text}]);
        const buffetText = text;
        setText('');
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json;charset=utf-8'
            },
            body: JSON.stringify({message: buffetText})
        });
        const data = await response.json();
        if (callback) callback(data.nluRecommendations);
        setDisabledLoading(false);
    }

    return (
        <div className={"ChatClient"}>
            <div className={"BodyMessages"}>
                {message.map((message, index) => <Message {...message} button={null} key={index} />)}
            </div>
            <div className={"MessageInput"}>
                <div>
                    <label className={classNames('Label', text.length > 0 || isActive ? 'LabelUp' : '')}>Ваш вопрос/сообщение</label>
                    <textarea disabled={disabled || disabledLoading} onFocus={() => setIsActive(true)}
                              onBlur={() => setIsActive(false)} value={text} onChange={(e) => setText(e.target.value)}/>
                </div>
                <Button text={'Отправить'} type={'normal'} disabled={disabled || disabledLoading} onClick={sendMessage} />
            </div>
        </div>
    )
}