import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";

import { getLabelText } from "../getLabelText";

export function createLabels(
    root,
    chart,
    pointData,
    locationSampleMap,
    language
) {

    const labelSeries = chart.series.push(
        am5map.MapPointSeries.new(root, {})
    );


    const labelItems = [];


    // ✅ 先注册 bullet
    labelSeries.bullets.push((root, series, dataItem) => {
        const data = dataItem.dataContext;
        const sampleIndex = locationSampleMap[data.locationID];

        const label = am5.Label.new(root, {
            text: getLabelText(data, language),
            centerX: am5.percent(50),
            centerY: am5.percent(100),
            dy: -12
        });

        labelItems.push({ id: data.locationID, sampleIndex, label, data });

        return am5.Bullet.new(root, { sprite: label });
    });

    // ✅ 再 setAll
    labelSeries.data.setAll(pointData);


    return {

        series:labelSeries,

        items:labelItems

    };

}