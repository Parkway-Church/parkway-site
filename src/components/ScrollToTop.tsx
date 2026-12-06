import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Record<string, string> = {
    '/': 'Parkway Christian Church | Davie, FL | Disciples of Christ',
    '/online': 'Parkway Online | Parkway Christian Church',
    '/live': 'Watch Live | Parkway Christian Church',
    '/mission': 'Our Mission | Parkway Christian Church',
    '/leadership': 'Our Leadership | Parkway Christian Church',
    '/elders': 'Circle of Elders | Parkway Christian Church',
    '/faith': 'Statement of Faith | Parkway Christian Church',
    '/sermons': 'Sermons | Parkway Christian Church',
    '/videos': 'Video Archives | Parkway Christian Church',
    '/gallery': 'Photo Gallery | Parkway Christian Church',
    '/volunteers': 'Volunteer Teams | Parkway Christian Church',
    '/groups': 'Life Groups | Parkway Christian Church',
    '/youth': 'The Park Youth | Parkway Christian Church',
    '/kids': 'Journey Kids | Parkway Christian Church',
    '/kids-visit': 'Plan A Kids Visit | Parkway Christian Church',
    '/journeyland': 'Journey Land | Parkway Christian Church',
    '/events': 'Events & Calendar | Parkway Christian Church',
    '/upcoming-events': 'Upcoming Special Events | Parkway Christian Church',
    '/giving': 'Give Online | Parkway Christian Church',
    '/vbs': 'Vacation Bible School | Parkway Christian Church',
};

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = ROUTE_TITLES[pathname] || ROUTE_TITLES['/'];
    }, [pathname]);

    return null;
};

export default ScrollToTop;
