import { useRef, useEffect, useState } from "react";
import Migration from "../sections/migration/migration";
import "../styles/migration.css"
import { getNarrativeProgress } from "../utils/progress/getNarrativeProgress";

import { migrationText } from "../assets/narrative/migration";

export default function ScrollForMigration({language}) {

    const migrationRef = useRef(null);
    const sectionRef = useRef(null);
    // const [birdId, setBirdId] =
    //     useState("orangeK9");
    const [birdId, setBirdId] =
        useState("KS18827");

    useEffect(() => {

        function onScroll() {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();

            const progress = getNarrativeProgress(
                rect,
                window.innerHeight
            );

            migrationRef.current?.updateProgress(progress);

            // console.log(progress);

        }

        onScroll();
        window.addEventListener("scroll", onScroll);

        return () => window.removeEventListener("scroll", onScroll);

    }, []);

    const handleBirdChange = (nextBirdId) => {
        setBirdId(nextBirdId);

        sectionRef.current?.scrollIntoView({
            behavior: "instant",
            block: "start",
        });
    };

    return (
        <>
            <div 
                className="migration-start-text"
                lang={language}
            >
                <p>{migrationText[language].one}</p>
            </div> 

            <div 
                className="migration-start-text"
                lang={language}
            >
                <p>{migrationText[language].two}</p>
            </div>  

            <div 
                className="migration-start-text"
                lang={language}
            >
                <p>{migrationText[language].three}</p>
            </div>                       

            <section ref={sectionRef} className="migration-section">

                <div className="migration-stickyContainer">
                    
                    <div className="bird-selector">
                        <button
                            className={
                                birdId === "KS18827"
                                    ? "bird-selector-button is-active"
                                    : "bird-selector-button"
                            }
                            onClick={() => handleBirdChange("KS18827")}
                        >
                            KS18827
                        </button>

                        <button
                            className={
                                birdId === "orangeK9"
                                    ? "bird-selector-button is-active"
                                    : "bird-selector-button"
                            }
                            onClick={() => handleBirdChange("orangeK9")}
                        >
                            Orange K9
                        </button>
                    </div>

                    <Migration 
                        key={birdId}
                        birdId={birdId} 
                        language={language}
                        ref={migrationRef} 
                    />

                </div>

            </section>        
        </>


    );

}