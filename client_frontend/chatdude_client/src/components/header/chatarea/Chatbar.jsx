import React from "react";
import { useState } from "react";
import "./Chatbar.css";

function Chatbar({ user }) {
    const [text, setText] = useState("");
    return (
        <div className="chatbar">
            <div className="row1">
                <img src={user.image} alt={user.name} width={40} height={40} />
                <h3>{user.name}</h3>

            </div>
            <div className="row2"></div>
            <div className="row3">
                <div className="left_grid">
                    <i className="bi bi-plus-lg"></i>
                    <i className="bi bi-file-earmark-image"></i>

                    <input
                        type="text"
                        placeholder="Type a Message"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                </div>

                <div className="send_icon">
                    <i className="bi bi-send-fill"></i>
                </div>
            </div>
        </div>
    )
}
export default Chatbar;