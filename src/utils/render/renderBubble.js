// export function renderbubble(
//     animationState, 
//     bubbleLabel, 
//     totalDistance, 
//     totalDays, 
//     language, 
//     narrative) {

//     const content = narrative?.content;
//     const birdId = narrative?.id;
  
//     if(animationState.type === "travel"){
        
//         if (birdId === "KS18827") {

//             bubbleLabel.set(
//                 "text",
//                 content[language]?.birdBubble(totalDistance, totalDays)
//             );

//         } else if (birdId === "orangeK9") {

//             bubbleLabel.set(
//                 "text",
//                 content[language]?.travel
//             );

//         }

//     }


//     if(animationState.type === "inspection"){
        
//         const command = animationState.locationID;

//         const text =
//         command
//             ? content[language]?.[command]
//             : null;

//         bubbleLabel.set(
//             "text",
//             text
//         );

//     }
// }

export function renderBubble(
    animationState,
    bubbleState,
    bubbleLabel,
    totalDistance,
    totalDays,
    language,
    narrative
) {
    const content = narrative?.content[language];
    const birdId = narrative?.id;

    if (!content) return;

    if (animationState?.type === "travel") {
        let text = null;

        if (birdId === "KS18827") {
            text = content.birdBubble(
                totalDistance,
                totalDays
            );
        } else if (birdId === "orangeK9") {
            text = content.travel;
        }

        bubbleLabel.set("text", text ?? "");
        return;
    }

    if (animationState?.type === "inspection") {
        const key = bubbleState?.id;
        console.log(bubbleState);
        
        const text = key ? content[key] : null;

        bubbleLabel.set("text", text ?? "");
        return;
    }

    bubbleLabel.set("text", "");
}