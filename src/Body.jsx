import React from "react";

import styles from "./styles/Body.module.css";

import Navbar from "./NavBar";
import Home from "./Home";
import About from "./About";
import Artworks from "./Artworks";

export default function Body() {
    return (
        <div className={styles.body}>
            <Navbar/>
            <Home/>
            <About/>
            <Artworks/>
        </div>
    )
}