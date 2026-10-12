import { deriveLocalProgress } from "./deriveLocalProgress";

export function deriveBubbleProgress(
    animationProgress,
    animationState
) {
    if (
        !animationState ||
        animationState.type !== "inspection"
    ) {
        return null;
    }

    return deriveLocalProgress(
        animationProgress,
        animationState.start,
        animationState.end
    );
}