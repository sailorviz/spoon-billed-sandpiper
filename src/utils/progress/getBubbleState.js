import { getTimelineState } from "./getTimelineState";

export function getBubbleState(
    narrativeState,
    animationState,
    bubbleProgress,
    bubbleTimelines
) {
    if (!narrativeState) {
        return null;
    }

    if (
        narrativeState.id !== "migration" ||
        !animationState ||
        animationState.type !== "inspection" ||
        bubbleProgress === null
    ) {
        return null;
    }

    const timeline =
        bubbleTimelines[
            animationState.locationID
        ];

    if (!timeline) {
        return null;
    }

    const bubbleState = getTimelineState(
        bubbleProgress,
        timeline
    );

    return bubbleState;
}