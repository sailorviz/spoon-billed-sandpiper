import { useRef, useEffect, useState } from "react";
import PopulationTimeline from "../sections/population/PopulationTimeline";
import PopulationDeclineRate from "../sections/population/PopulationDeclineRate";
import "../styles/population.css"
import { populationText } from "../assets/narrative/population";

export default function ScrollForPopulation({language}) {

    const sectionRef = useRef(null);
    const timelineRef = useRef(null);
    const declineRateRef = useRef(null);

    return (

        <section ref={sectionRef} className="population-section">

            <div 
                className="population-text"
                lang={language}
            >
                <p>{populationText[language].one}</p>
            </div>

            <PopulationTimeline 
                ref={timelineRef} 
            />

            <div 
                className="population-text"
                lang={language}
            >
                <p>{populationText[language].two}</p>
            </div>

            <PopulationDeclineRate 
                ref={declineRateRef} 
            />

        </section>

    );

}