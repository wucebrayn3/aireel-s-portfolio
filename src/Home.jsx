import React from "react";

import styles from "./styles/Home.module.css";

export default function Home() {
    return (
        <div className={styles.home}>
            <div className={styles.home_content}>
                <div className={styles.home_description}>
                    <h1>AIREEL M. HERNANDEZ</h1>
                    <h2>PORTFOLIO</h2>
                    <p>ILLUSTRATOR | ANIMATOR | GRAPHICS DESIGNER</p>
                </div>
            </div>
            <button>SEE MY WORKS</button>
        </div>
    )
}