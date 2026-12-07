// Feedback routing: which apps /api/feedback accepts, which Discord channel each one posts to,
// and how a message becomes a prefilled GitHub issue. How to change it: README.md → "Feedback".

module.exports = {
    allowedOrigins: ["https://timetablemanager.app", "https://www.timetablemanager.app"],

    apps: {
        tuna: {
            name: "Tuna",
            color: 0xff9f43,
            channel: "TUNA",
            github: {
                repo: "BennoCrafter/Tuna",
                labels: { bug: ["bug"], idea: ["enhancement"], other: [] },
            },
        },
        trackstar: {
            name: "TrackStar",
            color: 0xffb020,
            channel: "TRACKSTAR",
            github: {
                repo: "BennoCrafter/TrackStar",
                labels: { bug: ["bug"], idea: ["enhancement"], other: [] },
            },
        },
        timetable: {
            name: "Timetable Manager",
            color: 0x1e3bb3,
            channel: "TIMETABLE",
            github: {
                repo: "BennoCrafter/Timetable",
                labels: { bug: ["bug"], idea: ["enhancement"], other: ["other"] },
                extraLabels: ["external-feedback-issue"],
                langLabels: ["en", "de"],
            },
        },
        site: {
            name: "bennowo.de",
            color: 0xad4824,
            channel: "SITE",
            // No github entry: the message gets no "Create GitHub issue" link.
        },
        librepony: {
            name: "LibrePony",
            color: 0x04628a,
            channel: "LIBREPONY",
        },
    },
};
