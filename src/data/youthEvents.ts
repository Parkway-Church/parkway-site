export interface YouthEvent {
    id: number;
    title: string;
    description: string;
    date?: string;
    image: string;
    link: string;
    buttonText?: string;
}

export const youthEvents: YouthEvent[] = [
    {
        id: 1,
        title: "SUNDAY YOUTH",
        description: "Middle School + High School gathering for real talk and a deep dive into faith.",
        date: "SUNDAYS @ 11:30 AM",
        image: "/images/park_youth/sticker_bomb_bg.webp",
        link: "https://www.instagram.com/parkwaychristianchurch/",
        buttonText: "FOLLOW US"
    },
    {
        id: 2,
        title: "YOUTH NIGHT",
        description: "Real conversations. Real faith. Real community.",
        date: "EVERY TUESDAY @ 6:30 PM",
        image: "/images/park_youth/yth_connect.jpg",
        link: "/events",
        buttonText: "VIEW CALENDAR"
    },
    {
        id: 3,
        title: "SERVE WITH YOUTH",
        description: "Mentor students, lead small groups, and make an eternal impact.",
        date: "JOIN THE TEAM",
        image: "/images/park_youth/youth_retreat.webp",
        link: "/volunteers",
        buttonText: "VOLUNTEER"
    }
];
