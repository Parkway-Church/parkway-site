import type { YouthEvent } from './youthEvents';

export const mainEvents: YouthEvent[] = [
    {
        id: 1,
        title: "SUNDAY SERVICE",
        description: "Join us in person or online for worship and a message.",
        date: "SUNDAYS @ 10AM",
        image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        link: "/live",
        buttonText: "WATCH LIVE"
    },
    {
        id: 2,
        title: "COMMUNITY & SERVING",
        description: "Serving our local community together with the love of Christ.",
        date: "GET INVOLVED",
        image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        link: "/volunteers",
        buttonText: "VOLUNTEER"
    },
    {
        id: 3,
        title: "LIFE GROUPS",
        description: "Grow in faith and community throughout the week.",
        date: "WEEKLY",
        image: "/images/worship.webp",
        link: "/groups",
        buttonText: "FIND A GROUP"
    }
];
