export const narrativeTimeline = [

    {
        id: "overview",

        start: 0.00,
        end: 0.18
    },

    {
        id: "migration",

        start: 0.18,
        end: 1
    },

];

// export const overviewTimeline = [

//     {
//         id: "intro",

//         start: 0.00,
//         end: 0.35
//     },

//     {
//         id: "population",

//         start: 0.35,
//         end: 0.70
//     },

//     {
//         id: "decline",

//         start: 0.70,
//         end: 1.00
//     }

// ];


export const animationTimeline = [

    {
        id: "inspection-1",

        type: "inspection",

        start: 0.00,
        end: 0.08,
        
        locationID: 1
    },

    {
        id: "travel-1",

        type: "travel",

        start: 0.08,
        end: 0.16,

        from: 1,
        to: 2
    },


    {
        id: "inspection-2",

        type: "inspection",

        start: 0.16,
        end: 0.2,

        locationID: 2
    },

    {
        id: "travel-2",

        type: "travel",

        start: 0.2,
        end: 0.28,

        from: 2,
        to: 3
    },

    {
        id: "inspection-3",

        type: "inspection",

        start: 0.28,
        end: 0.36,

        locationID: 3
    },

    {
        id: "travel-3",

        type: "travel",

        start: 0.36,
        end: 0.46,

        from: 3,
        to: 4
    },

    {
        id: "inspection-4",

        type: "inspection",

        start: 0.46,
        end: 0.54,

        locationID: 4
    },

    {
        id: "travel-4",

        type: "travel",

        start: 0.54,
        end: 0.66,

        from: 4,
        to: 5
    },

    {
        id: "inspection-5",

        type: "inspection",

        start: 0.66,
        end: 0.74,

        locationID: 5
    },

    {
        id: "travel-5",

        type: "travel",

        start: 0.74,
        end: 0.86,

        from: 5,
        to: 6
    },

    {
        id: "inspection-6",

        type: "inspection",

        start: 0.86,
        end: 1,

        locationID: 6
    },

];

export const annotationTimelines = {
    overview: [
        { id: "o1", start: 0, end: 0.35 },
        { id: "o2", start: 0.35, end: 0.7 },
        { id: "o3", start: 0.7, end: 1 }
    ],

    inspection: {
        1: [
            { id: "a1", start: 0, end: 1 }
        ],

        4: [
            { id: "a4", start: 0, end: 1 }
        ],

        6: [
            { id: "a6", start: 0, end: 1 }
        ]
    }
};

export const bubbleTimelines = {
    1: [
        { id: "ins11", start: 0, end: 0.5 },
        { id: "ins12", start: 0.5, end: 1 }
    ],

    2: [
        { id: "ins21", start: 0, end: 1 }
    ],

    3: [
        { id: "ins31", start: 0, end: 0.5 },
        { id: "ins32", start: 0.5, end: 1 }
    ],

    4: [
        { id: "ins41", start: 0, end: 0.5 },
        { id: "ins42", start: 0.5, end: 1 }
    ],

    5: [
        { id: "ins51", start: 0, end: 0.5 },
        { id: "ins52", start: 0.5, end: 1 }
    ],

    6: [
        { id: "ins61", start: 0, end: 0.25 },
        { id: "ins62", start: 0.25, end: 0.5 },
        { id: "ins63", start: 0.5, end: 0.75 },
        { id: "ins64", start: 0.75, end: 1 }
    ]
};