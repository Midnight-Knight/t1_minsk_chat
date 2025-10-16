import './App.css';
import ChatClient from './registerChatClient/chatClient';

function App() {
    return (
        <ChatClient url={'f'} disabled={false} callback={() => {}}/>
    )
}

export default App
