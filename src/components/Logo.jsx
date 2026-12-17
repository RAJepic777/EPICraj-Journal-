import React from "react";
import logoMark from "../assets/epicraj-mark.svg";

function Logo() {
    return (
        <span className="brand-logo">
            <img className="brand-mark" src={logoMark} alt="" />
            <span className="brand-wordmark">EPICRAJ</span>
        </span>
    );
}

export default Logo;
