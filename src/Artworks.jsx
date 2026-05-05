import React from "react";

import styles from "./styles/Artworks.module.css";
import aireelagain from './assets/aireel_again.avif'
import artwork1 from './assets/artworks/kr69.png'
import artwork2 from './assets/artworks/kh9.png'
import artwork3 from './assets/artworks/kr68.png'
import artwork4 from './assets/artworks/aireel_artwork.avif'
import artwork5 from './assets/artworks/kr148.png'
import artwork6 from './assets/artworks/aventurine.png'
import artwork7 from './assets/artworks/kh24.png'
import artwork8 from './assets/artworks/kh8.png'
import artwork9 from './assets/artworks/aireel_art.avif'
import artwork10 from './assets/artworks/aireel_art_2.avif'
import artwork11 from './assets/artworks/aireel_art+_3.avif'
import artwork12 from './assets/artworks/aireel_flower_dude.avif'
import artwork13 from './assets/artworks/aireel_art_4.avif'
import artwork14 from './assets/artworks/aireel_art_5.avif'
import artwork15 from './assets/artworks/aireel_art_6.avif'
import artwork16 from './assets/artworks/aireel_art_7.avif'
import artwork17 from './assets/artworks/aireel_art_8.avif'
import artwork18 from './assets/artworks/aireel_art_9.avif'
import artwork19 from './assets/artworks/aireel_art_10.avif'
import artwork20 from './assets/artworks/aireel_art_11.avif'
import artwork21 from './assets/artworks/aireel_art_12.avif'
import artwork22 from './assets/artworks/aireel_art_13.avif'
import artwork23 from './assets/artworks/aireel_art_14.avif'
import artwork24 from './assets/artworks/aireel_art_15.avif'
import artwork25 from './assets/artworks/aireel_art_16.avif'
import artwork26 from './assets/artworks/aireel_art_17.avif'
import artwork27 from './assets/artworks/aireel_art_18.avif'
import artwork28 from './assets/artworks/aireel_art_19.avif'
import artwork29 from './assets/artworks/aireel_art_20.avif'
import artwork30 from './assets/artworks/aireel_art_21.avif'
import artwork31 from './assets/artworks/aireel_art_22.avif'
import artwork32 from './assets/artworks/aireel_art_23.avif'
import aireelagainnn from './assets/aireel_againnnn.avif'


export default function Artworks() {
    return (
        <div className={styles.artworks}>
            <div className={styles.artworks_header}>
                <img src={aireelagain} alt="Aireel Again" />
                <h1>ARTWORKS</h1>
                <p>Below are some of my works. 
                    Few are illustrations of <br /> my original characters, 
                    some are just fanarts.
                </p>
            </div>
            <div className={styles.artworks_content}>
                <img className={styles.artwork} src={artwork1} alt="" />
                <img className={styles.artwork} src={artwork2} alt="" />
                <img className={styles.artwork} src={artwork3} alt="" />
                <img className={styles.artwork} src={artwork4} alt="" />
            </div>
            <div className={styles.artworks_gallery_view}>
                <div className={styles.gallery_row_small}>
                    <img src={artwork5} alt="" srcset="" />
                    <img src={artwork6} alt="" srcset="" />
                    <img src={artwork7} alt="" srcset="" />
                    <img src={artwork8} alt="" srcset="" />
                    <img src={artwork9} alt="" srcset="" />
                </div>
                <div className={styles.gallery_row_small}>
                    <img src={artwork10} alt="" srcset="" />
                    <img src={artwork11} alt="" srcset="" />
                    <img src={artwork12} alt="" srcset="" />
                    <img src={artwork13} alt="" srcset="" />
                    <img src={artwork14} alt="" srcset="" />
                </div>
                <div className={styles.gallery_row_smaller}>
                    <img src={artwork15} alt="" srcset="" />
                    <img src={artwork16} alt="" srcset="" />
                    <img src={artwork17} alt="" srcset="" />
                    <img src={artwork18} alt="" srcset="" />
                    <img src={artwork19} alt="" srcset="" />
                </div>
                <div className={styles.gallery_row_small}>
                    <img src={artwork20} alt="" srcset="" />
                    <img src={artwork21} alt="" srcset="" />
                    <img src={artwork22} alt="" srcset="" />
                    <img src={artwork23} alt="" srcset="" />
                    <img src={artwork24} alt="" srcset="" />
                </div>
                <div className={styles.gallery_row_smaller}>
                    <img src={artwork25} alt="" srcset="" />
                    <img src={artwork26} alt="" srcset="" />
                    <img src={artwork27} alt="" srcset="" />
                    <img src={artwork28} alt="" srcset="" />
                    <img src={artwork29} alt="" srcset="" />
                </div>
                <div className={styles.gallery_row_medium}>
                    <img src={artwork30} alt="" srcset="" />
                    <img src={artwork31} alt="" srcset="" />
                    <img src={artwork32} alt="" srcset="" />
                </div>
            </div>
            <div className={styles.commisioned_artworks_header}>
                <h1>COMMISIONED ARTWORKS</h1>
                <p>Artworks commissioned to me by a buncha cool people.</p>
                <p>Their support mean a lot to me and they're the best&lt;33</p>
                <img src={aireelagainnn} alt="" />
            </div>
        </div>
    )
}