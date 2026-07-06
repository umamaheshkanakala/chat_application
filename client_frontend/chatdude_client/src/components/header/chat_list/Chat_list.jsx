import React from "react";
import "./chat_list.css";

function Chat_list({ users, setSelectedUser }) {


    return (
        <div>
            {users.map((user) => (
                <div className="chat_container1" key={user.name} onClick={() => setSelectedUser(user)}>
                    <div>
                        <img src={user.image} width={30} height={35} alt={user.name} />
                    </div>

                    <div className="text">
                        <h3>{user.name}</h3>
                        <p>{user.message}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Chat_list;