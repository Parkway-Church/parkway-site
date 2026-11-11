import type { YouthEvent } from '../data/youthEvents';

/**
 * SECURITY NOTE: Do not set VITE_FB_ACCESS_TOKEN to a long-lived Page or User Access Token
 * in production builds, as VITE_* variables are bundled into client-side code.
 * If Facebook Graph API integration is enabled, proxy requests through a Firebase Cloud Function.
 */
const FB_ACCESS_TOKEN = import.meta.env.VITE_FB_ACCESS_TOKEN;
const DEFAULT_PAGE_ID = import.meta.env.VITE_FB_PAGE_ID;

interface FacebookApiEvent {
    id: string;
    name: string;
    description?: string;
    start_time: string;
    cover?: {
        source?: string;
    };
}

export const fetchFacebookEvents = async (pageId: string = DEFAULT_PAGE_ID, accessToken: string = FB_ACCESS_TOKEN): Promise<YouthEvent[]> => {
    if (!accessToken || !pageId) {
        console.warn(`Facebook Credentials missing for Page ID: ${pageId}. Returning mock data.`);
        // Fallback to static data if no credentials
        return [];
    }

    try {
        // Fetch events from the page
        // fields needed: name, description, start_time, cover, id
        const response = await fetch(
            `https://graph.facebook.com/v18.0/${encodeURIComponent(pageId)}/events?fields=id,name,description,start_time,cover,place&access_token=${encodeURIComponent(accessToken)}`
        );

        const data = await response.json();

        if (data.error) {
            console.error("Facebook API Error:", data.error);
            return [];
        }

        const events: FacebookApiEvent[] = data.data || [];
        const now = new Date();

        // 1. Filter: future events only
        const futureEvents = events.filter((event) => {
            const eventDate = new Date(event.start_time);
            return eventDate > now;
        });

        // 2. Sort: nearest date first
        futureEvents.sort((a, b) => {
            return new Date(a.start_time).getTime() - new Date(b.start_time).getTime();
        });

        // 3. Limit: Top 3
        const top3Events = futureEvents.slice(0, 3);

        // 4. Map to YouthEvent
        return top3Events.map((event, idx) => ({
            id: Number(event.id) || idx + 1,
            title: event.name,
            description: event.description || "Join us for this event!",
            date: new Date(event.start_time).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase(),
            image: event.cover?.source || '/images/park_youth/sticker_bomb_bg.png', // Fallback image
            link: `https://www.facebook.com/events/${encodeURIComponent(event.id)}`,
            buttonText: 'VIEW EVENT'
        }));

    } catch (error) {
        console.error(`Failed to fetch Facebook events for Page ID ${pageId}:`, error);
        return [];
    }
};
