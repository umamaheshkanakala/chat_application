import React from "react";

import "./Sidebar1.css";
import Chat_list from "../chat_list/chat_list";
import Search from "../search/Search";

function Sidebar1({ users, setSelectedUser }) {
    return (
        <div className="sidebar">
            <Search />
            <Chat_list users={users} setSelectedUser={setSelectedUser} />
        </div>
    );
}
export default Sidebar1;