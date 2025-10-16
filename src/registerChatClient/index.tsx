// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import React from "react";
import ReactDOM from "react-dom/client";
import ChatClient from "./chatClient";
import NoAttributeChat from "./noAttributeChat";

type dataF = ((data: {accuracy: number;
    audience: string;
    category: string;
    subCategory: string;
    priority: string;
    question: string;
    answer: string;
    id: string}[]) => void) | null;

class RegisterChatClient extends HTMLElement {
    private root?: ReactDOM.Root;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    private shadowRootRef?: ShadowRoot;
    private _callback?: dataF = null;
    private _disabled?: boolean = false;

    static get observedAttributes() {
        return ["url"];
    }

    set callback(fn: dataF) {
        if (fn) this._callback = fn;
        else this._callback = null;
        this.render();
    }

    get callback() {
        return this._callback || null;
    }

    set disabled(ds: boolean) {
        if (ds) this._disabled = ds;
        else this._disabled = false;
        this.render();
    }

    get disabled() {
        return this._disabled || false;
    }

    connectedCallback() {
        // создаём shadowRoot
        const shadow = this.attachShadow({ mode: "open" });
        this.shadowRootRef = shadow;

        // подключаем CSS внутрь shadowRoot
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "/chat-client.css";
        shadow.appendChild(link);

        // ✅ создаём React-корень прямо в shadowRoot
        this.root = ReactDOM.createRoot(shadow);
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        if (!this.root) return;

        const url = this.getAttribute("url");

        console.log(this._callback);
        console.log(this._disabled);
        if (url && this._callback && this._disabled !== undefined)
            this.root.render(<ChatClient url={url} disabled={this._disabled} callback={this._callback} />);
        else
            this.root.render(<NoAttributeChat />);
    }

    disconnectedCallback() {
        this.root?.unmount();
    }
}

customElements.define("chat-client", RegisterChatClient);
