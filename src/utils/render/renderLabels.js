import { getLabelText } from "../map/getLabelText";

// export function renderLabels(
//     labels,
//     currentSampleIndex
// ){

//     if(
//         !labels 
//     ){
//         return;
//     }


//     labels.items.forEach(item=>{

//         item.label.set(
//             "visible",
//             false
//         );

//         if(
//             currentSampleIndex >= item.sampleIndex
//         ){

//             item.label.set(
//                 "visible",
//                 true
//             );

//         } 
        

//     });

// }

export function renderLabels(
    labels,
    currentSampleIndex,
    language,
    mode = "passed"
){

    if (!labels) {
        return;
    }

    labels.items.forEach(item => {

        // ---- 文本：永远按当前语言刷新（与可见性无关）----
        item.label.set(
            "text",
            getLabelText(item.data, language)
        );

        // ---- 可见性：按 mode 决定 ----
        if (mode === "all") {

            item.label.set(
                "visible",
                true
            );

        } else {

            item.label.set(
                "visible",
                currentSampleIndex >= item.sampleIndex
            );

        }

    });

}