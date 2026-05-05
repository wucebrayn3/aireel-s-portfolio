import React, { useState, useEffect } from "react";
import styles from "./styles/Navbar.module.css";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className={`${styles.navigation_panel} ${isScrolled ? styles.scrolled : ""}`}>
            <h1 className={styles.logo}>SLEEPIIKHAO</h1>
            <div className={styles.navigation_buttons}>
                <p className={styles.navigation_button}>Home</p>
                <p className={styles.navigation_button}>About</p>
                <p className={styles.navigation_button}>Artworks</p>
                <p className={styles.navigation_button}>Animations</p>
                <p className={styles.navigation_button}>Projects</p>
            </div>
        </div>
    )
}