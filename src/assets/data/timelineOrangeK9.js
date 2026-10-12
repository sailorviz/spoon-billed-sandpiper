export const narrativeTimeline = [

    {
        id: "overview",

        start: 0.00,
        end: 0.15
    },

    {
        id: "migration",

        start: 0.15,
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
        end: 0.15,
        from: 1,
        to: 2
    },

    {
        id: "inspection-2",
        type: "inspection",
        start: 0.15,
        end: 0.20,
        locationID: 2
    },

    {
        id: "travel-2",
        type: "travel",
        start: 0.20,
        end: 0.27,
        from: 2,
        to: 3
    },

    {
        id: "inspection-3",
        type: "inspection",
        start: 0.27,
        end: 0.34,
        locationID: 3
    },

    {
        id: "travel-3",
        type: "travel",
        start: 0.34,
        end: 0.43,
        from: 3,
        to: 4
    },

    {
        id: "inspection-4",
        type: "inspection",
        start: 0.43,
        end: 0.51,
        locationID: 4
    },

    {
        id: "travel-4",
        type: "travel",
        start: 0.51,
        end: 0.60,
        from: 4,
        to: 5
    },

    {
        id: "inspection-5",
        type: "inspection",
        start: 0.60,
        end: 0.66,
        locationID: 5
    },

    {
        id: "travel-5",
        type: "travel",
        start: 0.66,
        end: 0.76,
        from: 5,
        to: 6
    },

    {
        id: "inspection-6",
        type: "inspection",
        start: 0.76,
        end: 0.83,
        locationID: 6
    },

    {
        id: "travel-6",
        type: "travel",
        start: 0.83,
        end: 0.90,
        from: 6,
        to: 7
    },

    {
        id: "inspection-7",
        type: "inspection",
        start: 0.90,
        end: 1.00,
        locationID: 7
    }

];


export const annotationTimelines = {

    overview: [
        { id: "o1", start: 0.00, end: 0.30 },
        { id: "o2", start: 0.30, end: 0.65 },
        { id: "o3", start: 0.65, end: 1.00 }
    ],

    inspection: {

        1: [
            { id: "a1", start: 0.00, end: 1.00 }
        ],

        3: [
            { id: "a3", start: 0.00, end: 1.00 }
        ],

        4: [
            { id: "a4", start: 0.00, end: 1.00 }
        ],

        7: [
            { id: "a7", start: 0.00, end: 1.00 }
        ]

    }

};


export const bubbleTimelines = {

    1: [
        { id: "ins11", start: 0.00, end: 0.50 },
        { id: "ins12", start: 0.50, end: 1.00 }
    ],

    2: [
        { id: "ins21", start: 0.00, end: 1.00 }
    ],

    3: [
        { id: "ins31", start: 0.00, end: 0.50 },
        { id: "ins32", start: 0.50, end: 1.00 }
    ],

    4: [
        { id: "ins41", start: 0.00, end: 0.34 },
        { id: "ins42", start: 0.34, end: 0.67 },
        { id: "ins43", start: 0.67, end: 1.00 }
    ],

    5: [
        { id: "ins51", start: 0.00, end: 0.50 },
        { id: "ins52", start: 0.50, end: 1.00 }
    ],

    6: [
        { id: "ins61", start: 0.00, end: 0.34 },
        { id: "ins62", start: 0.34, end: 0.67 },
        { id: "ins63", start: 0.67, end: 1.00 }
    ],

    7: [
        { id: "ins71", start: 0.00, end: 0.50 },
        { id: "ins72", start: 0.50, end: 1.00 }
    ]

};
