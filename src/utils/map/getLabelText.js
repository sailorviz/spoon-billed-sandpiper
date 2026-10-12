export function getLabelText(data, language) {
    const isChinese = language === "zh";

    const location = isChinese
        ? data.location_zh || data.location
        : data.location;

    const country = isChinese
        ? data.country_zh || data.country
        : data.country;

    return [location, country]
        .filter(value => value?.trim())
        .join(isChinese ? "，" : ", ");
}