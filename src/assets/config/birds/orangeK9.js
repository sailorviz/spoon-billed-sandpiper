import { 
  narrativeTimeline,
  animationTimeline,
  annotationTimelines,
  bubbleTimelines
 } from "../../data/timelineOrangeK9";

 import { narrative } from "../../narrative/orangeK9";

 export default {

    id:"orangeK9",

    csvPath:
        "/data/orangeK9_migration.csv",

    timeline: {

        narrative:
            narrativeTimeline,

        overview:
            annotationTimelines.overview,

        animation:
            animationTimeline,

        annotation:
            annotationTimelines,

        bubble: 
            bubbleTimelines            

    },

    narrative: {

        id: "orangeK9",
        content: narrative
        
    }

};