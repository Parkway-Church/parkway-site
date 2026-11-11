import { calendarConfig } from '../config/calendar';
import { generateGoogleCalendarLink } from '../utils/calendarUtils';
import { getEventImage } from '../config/eventImages';

// Represents the event schema expected by the UI
export interface CalendarEvent {
    id: string;
    title: string;
    date: string; // Formatted date string for display
    description: string;
    image: string;
    link: string; // The "Add to Calendar" or registration link
    buttonText: string;
}

export interface GrapeBannerEvent {
    id: string;
    title: string;
    date: string;       // e.g. "SAT, MAY 10"
    time: string;       // e.g. "6:00 PM" or "All Day"
    description: string;
    image: string;
    link: string;
    location?: string;
    buttonText?: string;
}

interface GoogleCalendarApiEvent {
    id: string;
    summary?: string;
    description?: string;
    location?: string;
    start: {
        date?: string;
        dateTime?: string;
    };
    end?: {
        date?: string;
        dateTime?: string;
    };
}

/**
 * Validates that a dynamically extracted URL uses a safe HTTP/HTTPS scheme.
 * Prevents javascript: or data: URI injection from external calendar descriptions.
 */
export const sanitizeExternalUrl = (rawUrl: string | null | undefined): string | null => {
    if (!rawUrl) return null;
    try {
        const parsed = new URL(rawUrl.trim());
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.toString();
        }
        return null;
    } catch {
        return null;
    }
};

/**
 * Safely strips HTML tags without executing scripts or triggering inline event handlers.
 */
const stripHtml = (html: string): string => {
    if (!html) return '';
    if (typeof DOMParser !== 'undefined') {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return (doc.body.textContent || '').trim();
    }
    return html.replace(/<[^>]*>?/gm, '').trim();
};

/**
 * Helper to extract registration link from event description HTML.
 */
export const extractRegistrationLink = (descriptionHtml: string): string | null => {
    if (!descriptionHtml) return null;

    // Regex to match anchor tags and extract href and inner text
    const anchorRegex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    const links: { href: string; text: string }[] = [];
    let match;

    while ((match = anchorRegex.exec(descriptionHtml)) !== null) {
        const safeHref = sanitizeExternalUrl(match[1]);
        if (safeHref) {
            links.push({
                href: safeHref,
                text: stripHtml(match[2])
            });
        }
    }

    // 1. Look for anchor tag whose visible text contains 'register' or 'registration' (case-insensitive)
    for (const link of links) {
        if (/register|registration/i.test(link.text)) {
            return link.href;
        }
    }

    // 2. Look for the word 'registration' or 'register' in the HTML (case-insensitive) and find the first URL after it
    const lowerHtml = descriptionHtml.toLowerCase();
    const regIndex = lowerHtml.indexOf('registration');
    const registerIndex = lowerHtml.indexOf('register');
    
    // Choose the earliest occurrence of either word
    let targetIndex = -1;
    if (regIndex !== -1 && registerIndex !== -1) {
        targetIndex = Math.min(regIndex, registerIndex);
    } else if (regIndex !== -1) {
        targetIndex = regIndex;
    } else if (registerIndex !== -1) {
        targetIndex = registerIndex;
    }

    if (targetIndex !== -1) {
        const afterText = descriptionHtml.substring(targetIndex);
        
        // Find the first <a> tag href in the text after "registration" or "register"
        const firstLinkAfter = afterText.match(/<a\s+[^>]*href=["']([^"']+)["']/i);
        if (firstLinkAfter && firstLinkAfter[1]) {
            const safeLink = sanitizeExternalUrl(firstLinkAfter[1]);
            if (safeLink) return safeLink;
        }

        // If no <a> tag after it, look for a plain URL (http/https) in the text after it
        const firstUrlAfter = afterText.match(/https?:\/\/[^\s<"']+/i);
        if (firstUrlAfter && firstUrlAfter[0]) {
            const safeUrl = sanitizeExternalUrl(firstUrlAfter[0]);
            if (safeUrl) {
                const isImage = /\.(jpg|jpeg|png|gif|webp|avif|svg)(\?.*)?$/i.test(safeUrl);
                if (!isImage) {
                    return safeUrl;
                }
            }
        }
    }

    // 3. Fallback: Check if there's any link that matches common registration platforms
    for (const link of links) {
        if (/forms\.gle|docs\.google\.com\/forms|regfox|eventbrite/i.test(link.href)) {
            return link.href;
        }
    }

    return null;
};

/**
 * Fetches the upcoming events from the configured Google Calendar.
 * Requires `VITE_GOOGLE_CALENDAR_API_KEY` to be set in `.env`.
 */
export const fetchUpcomingEvents = async (maxResults: number = 3, targetCalendarId?: string, offsetDays: number = 0): Promise<CalendarEvent[]> => {
    const apiKey = import.meta.env.VITE_GOOGLE_CALENDAR_API_KEY;
    
    if (!apiKey) {
        console.warn('Google Calendar API Key is missing. Please add VITE_GOOGLE_CALENDAR_API_KEY to your .env file.');
        return [];
    }

    const activeCalendarId = targetCalendarId || calendarConfig.calendarId;
    
    // Set timeMin to offsetDays from now (to optionally skip immediate events)
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + offsetDays);
    const timeMin = futureDate.toISOString();
    
    const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(activeCalendarId)}/events?key=${apiKey}&timeMin=${timeMin}&maxResults=${maxResults}&singleEvents=true&orderBy=startTime`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Calendar API returned status ${response.status}`);
        }

        const data = await response.json();
        const events: GoogleCalendarApiEvent[] = data.items || [];

        return events.map((event): CalendarEvent => {
            const summary = event.summary || 'Untitled Event';
            const startDateTime = event.start.dateTime || event.start.date || new Date().toISOString();
            const endDateTime = event.end?.dateTime || event.end?.date;
            
            let formattedDate = '';
            
            if (event.start.date) {
                // It's an all-day event in 'YYYY-MM-DD' format.
                // Parsing directly with 'new Date(string)' assumes UTC, shifting it back a day when converting to local time.
                const [year, month, day] = event.start.date.split('-');
                const localDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
                formattedDate = localDate.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                }).toUpperCase();
            } else if (event.start.dateTime) {
                // It's a timed event with its own timezone offset.
                const startDateObj = new Date(event.start.dateTime);
                formattedDate = startDateObj.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                }).toUpperCase();
            }

            // Extract the first image from the HTML description, if it exists
            const descriptionHtml = event.description || '';
            const imgMatch = descriptionHtml.match(/<img[^>]+src="([^">]+)"/);
            const htmlImageUrl = sanitizeExternalUrl(imgMatch?.[1]);

            const imageUrl = getEventImage(summary, htmlImageUrl);

            const cleanDescription = stripHtml(descriptionHtml);
            const truncatedDesc = cleanDescription.length > 150 
                ? cleanDescription.substring(0, 150) + '...' 
                : cleanDescription;

            const googleCalendarLink = generateGoogleCalendarLink({
                title: summary,
                description: descriptionHtml,
                startDate: startDateTime,
                endDate: endDateTime,
                location: event.location
            });

            const registrationLink = extractRegistrationLink(descriptionHtml);

            return {
                id: event.id,
                title: summary,
                date: formattedDate,
                description: truncatedDesc,
                image: imageUrl,
                link: registrationLink || googleCalendarLink,
                buttonText: registrationLink ? 'Register Now' : 'Add to Calendar'
            };
        });
    } catch (error) {
        console.error('Failed to fetch calendar events:', error);
        return [];
    }
};

const SPECIAL_EVENT_LABEL = 'special event';

const isSpecialEvent = (e: GoogleCalendarApiEvent): boolean => {
    const titleMatch = (e.summary || '').toLowerCase().includes(SPECIAL_EVENT_LABEL);
    const descMatch = stripHtml(e.description || '').toLowerCase().includes(SPECIAL_EVENT_LABEL);
    return titleMatch || descMatch;
};

const transformToGrapeBannerEvent = (e: GoogleCalendarApiEvent): GrapeBannerEvent => {
    const summary = e.summary || 'Special Event';
    const startRaw = e.start.dateTime || e.start.date || new Date().toISOString();
    const endRaw = e.end?.dateTime || e.end?.date;
    const isAllDay = !e.start.dateTime;

    let dateDisplay = '';
    let timeDisplay = 'All Day';

    if (isAllDay && e.start.date) {
        const [year, month, day] = e.start.date.split('-');
        const d = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        dateDisplay = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();
    } else if (e.start.dateTime) {
        const d = new Date(e.start.dateTime);
        dateDisplay = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();
        timeDisplay = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }

    const descHtml = e.description || '';
    const imgMatch = descHtml.match(/<img[^>]+src="([^">]+)"/);
    const image = getEventImage(summary, sanitizeExternalUrl(imgMatch?.[1]));
    const cleanDesc = stripHtml(descHtml);
    const description = cleanDesc.length > 300 ? cleanDesc.substring(0, 300) + '...' : cleanDesc;
    const googleCalendarLink = generateGoogleCalendarLink({ title: summary, description: descHtml, startDate: startRaw, endDate: endRaw, location: e.location });

    const registrationLink = extractRegistrationLink(descHtml);

    return { 
        id: e.id, 
        title: summary, 
        date: dateDisplay, 
        time: timeDisplay, 
        description, 
        image, 
        link: registrationLink || googleCalendarLink, 
        location: e.location,
        buttonText: registrationLink ? 'Register Now' : 'Add to Calendar'
    };
};

const fetchSpecialEventsRaw = async (targetCalendarId?: string): Promise<GoogleCalendarApiEvent[]> => {
    const apiKey = import.meta.env.VITE_GOOGLE_CALENDAR_API_KEY;
    if (!apiKey) return [];
    const activeCalendarId = targetCalendarId || calendarConfig.calendarId;
    const timeMin = new Date().toISOString();
    const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(activeCalendarId)}/events?key=${apiKey}&timeMin=${timeMin}&maxResults=50&singleEvents=true&orderBy=startTime`;
    try {
        const response = await fetch(url);
        if (!response.ok) return [];
        const data = await response.json();
        const items: GoogleCalendarApiEvent[] = data.items || [];
        return items.filter(isSpecialEvent);
    } catch {
        return [];
    }
};

export const fetchSpecialEvent = async (targetCalendarId?: string): Promise<GrapeBannerEvent | null> => {
    const items = await fetchSpecialEventsRaw(targetCalendarId);
    return items.length > 0 ? transformToGrapeBannerEvent(items[0]) : null;
};

export const fetchAllSpecialEvents = async (): Promise<GrapeBannerEvent[]> => {
    const items = await fetchSpecialEventsRaw();
    return items.map(transformToGrapeBannerEvent);
};
