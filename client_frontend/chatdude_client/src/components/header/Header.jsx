import React from "react";
import "./Header.css";
import SendIcon from '@rsuite/icons/Send';
import AdminIcon from '@rsuite/icons/Admin';
import OffRoundIcon from '@rsuite/icons/OffRound';
function Header({ user }) {

    return (
        <div className="header">
            <div className="left_grid">
                <i class="bi bi-send-fill"><span>Chat Dude</span></i>
            </div>
            <div className="right_grid">
                <img src={user.image} width={30} height={30} />
                <h3>{user.name}</h3>
                <i class="bi bi-power"></i>


            </div>
        </div>
    )
}
export default Header;