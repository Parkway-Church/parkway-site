/**
 * Formats a timed Date object to the YYYYMMDDTHHmmssZ UTC format required by Google Calendar.
 */
const formatDateTimeForGoogleCalendar = (date: Date): string => {
    return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
};

/**
 * Checks whether a date string is an all-day YYYY-MM-DD date (without time component).
 */
const isAllDayDateString = (value: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(value.trim());

/**
 * Adds days to a YYYY-MM-DD date string without UTC-to-local timezone drift.
 */
const addDaysToDateOnly = (dateStr: string, days: number): string => {
    const [year, month, day] = dateStr.split('-').map(Number);
    const d = new Date(Date.UTC(year, month - 1, day + days));
    return d.toISOString().slice(0, 10).replace(/-/g, '');
};

/**
 * Safely strips HTML tags and decodes HTML entities into plain text.
 */
const htmlToPlainText = (html: string): string => {
    if (typeof DOMParser !== 'undefined') {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return (doc.body.textContent || '').trim();
    }
    return html.replace(/<[^>]*>?/gm, '').trim();
};

/**
 * Generates a Google Calendar "Add to Calendar" link (action=TEMPLATE).
 */
export const generateGoogleCalendarLink = (event: {
    title: string;
    description: string;
    startDate: string;
    endDate?: string;
    location?: string;
}): string => {
    let datesParam: string;

    if (isAllDayDateString(event.startDate)) {
        const startFormatted = event.startDate.trim().replace(/-/g, '');
        const endFormatted = event.endDate && isAllDayDateString(event.endDate)
            ? event.endDate.trim().replace(/-/g, '')
            : addDaysToDateOnly(event.startDate.trim(), 1);
        datesParam = `${startFormatted}/${endFormatted}`;
    } else {
        const start = new Date(event.startDate);
        const end = event.endDate
            ? new Date(event.endDate)
            : new Date(start.getTime() + 60 * 60 * 1000);
        datesParam = `${formatDateTimeForGoogleCalendar(start)}/${formatDateTimeForGoogleCalendar(end)}`;
    }

    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.append('action', 'TEMPLATE');
    url.searchParams.append('text', event.title);
    url.searchParams.append('dates', datesParam);

    if (event.description) {
        const strippedDesc = htmlToPlainText(event.description);
        if (strippedDesc) {
            url.searchParams.append('details', strippedDesc);
        }
    }

    if (event.location) {
        url.searchParams.append('location', event.location);
    }

    return url.toString();
};
