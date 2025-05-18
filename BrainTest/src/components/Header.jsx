import React from "react";
import { Link } from "react-router-dom";
import NavbarTop from "../layout/Navbar/NavbarTop";
import NavbarBottom from "../layout/Navbar/NavbarBottom";

const Header = () => {
    return(
        <header>
            <NavbarTop />
            <NavbarBottom />
        </header>
    )
}

export default Header;