import React from "react";

import icon1 from './assets/icons/icon 1@2x.png.png'
import icon2 from './assets/icons/icon 2.avif'
import icon3 from './assets/icons/icon 3@2x.png'
import icon4 from './assets/icons/icon 4@2x.png'
import icon5 from './assets/icons/icon 5.avif'
import icon6 from './assets/icons/icon 6@2x.png'
import styles from './styles/About.module.css';
import aireel from '../src/assets/Aireel.avif';

export default function About() {
    return (
        <div className={styles.about}>
            <div className={styles.about_content}>
                <h1>ABOUT ME</h1>
                <p>
                    Hi there! I'm Aireel, aka Khao. 
                    I'm a digital artist and an aspiring animator. 
                    I like to test different artstyles 
                    ranging from cartoony to anime-ish aesthetic.
                </p>
                <br />
                <br />
                <br />
                <h2>I'M FAMILIAR WITH:</h2>
                <div className={styles.icons}>
                    <div>
                        <img className={styles.icon} src={icon1} alt="" />
                        <img className={styles.icon} src={icon2} alt="" />
                        <img className={styles.icon} src={icon3} alt="" />
                    </div>
                    <div>
                        <img className={styles.icon} src={icon4} alt="" />
                        <img className={styles.icon} src={icon5} alt="" />
                        <img className={styles.icon} src={icon6} alt="" />
                    </div>
                </div>
            </div>
            <div className={`${styles.about_content} ${styles.about_image_container}`}>
                <img className={styles.about_image} src={aireel} alt="" srcset="" />
            </div>
        </div>
    )
}