import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GiveModal from './GiveModal';


const Navbar: React.FC = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [isGiveModalOpen, setIsGiveModalOpen] = useState(false);

    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState<string | null>(null);

    const lightPages = ['/leadership', '/elders', '/kids', '/journeyland', '/mission', '/faith', '/volunteers', '/groups', '/events'];
    const isLightPage = lightPages.includes(location.pathname);

    const toggleSection = (section: string) => {
        setActiveSection(activeSection === section ? null : section);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
                ? 'bg-brand-black/95 backdrop-blur-sm py-4 text-white'
                : (isLightPage ? 'bg-white/90 backdrop-blur-md py-4 text-brand-black shadow-md' : 'bg-transparent py-6 text-white')
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold tracking-tighter uppercase">
                    PARKWAY <span className="text-brand-red">CHRISTIAN</span> CHURCH
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide">
                    {/* Who We Are Dropdown */}
                    <div className="relative group">
                        <button type="button" className="hover:text-brand-red transition-colors flex items-center gap-1 uppercase">
                            WHO WE ARE
                        </button>
                        <div className="absolute top-full left-0 w-56 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 transform -translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0">
                            <div className="bg-brand-black/95 backdrop-blur-md border md:border-t-2 border-brand-red py-2 shadow-xl rounded-b-md text-white">
                                <Link to="/mission" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Our Mission</Link>
                                <Link to="/faith" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Our Statement of Faith</Link>
                                <Link to="/leadership" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Our Leadership Team</Link>
                                <Link to="/elders" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Circle of Elders</Link>
                                <a href="https://www.pcs-fl.net/" target="_blank" rel="noopener noreferrer" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">School</a>
                            </div>
                        </div>
                    </div>

                    {/* Get Connected Dropdown */}
                    <div className="relative group">
                        <button type="button" className="hover:text-brand-red transition-colors flex items-center gap-1 uppercase">
                            GET CONNECTED
                        </button>
                        <div className="absolute top-full left-0 w-56 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 transform -translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0">
                            <div className="bg-brand-black/95 backdrop-blur-md border md:border-t-2 border-brand-red py-2 shadow-xl rounded-b-md text-white">
                                <Link to="/online" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Parkway Online</Link>
                                <Link to="/groups" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Life Groups</Link>
                                <Link to="/journeyland" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Journey Land</Link>
                                <Link to="/kids" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Journey Kids</Link>
                                <Link to="/youth" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">The Park Youth</Link>
                                <Link to="/events" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Weekly Calendar</Link>
                                <Link to="/upcoming-events" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Upcoming Events</Link>
                            </div>
                        </div>
                    </div>
                    {/* Resources Dropdown */}
                    <div className="relative group">
                        <button type="button" className="hover:text-brand-red transition-colors flex items-center gap-1 uppercase">
                            RESOURCES
                        </button>
                        <div className="absolute top-full left-0 w-56 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 transform -translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0">
                            <div className="bg-brand-black/95 backdrop-blur-md border md:border-t-2 border-brand-red py-2 shadow-xl rounded-b-md text-white">
                                <Link to="/volunteers" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Volunteers</Link>
                                <Link to="/groups" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Get Connected</Link>
                                <Link to="/sermons" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Sermons</Link>
                                <Link to="/videos" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Videos</Link>
                                <Link to="/gallery" className="block px-6 py-3 hover:bg-brand-red/20 hover:text-brand-red transition-colors">Gallery</Link>
                            </div>
                        </div>
                    </div>
                    <button type="button" onClick={() => setIsGiveModalOpen(true)} className="hover:text-brand-red transition-colors font-semibold uppercase">GIVE</button>
                    <Link
                        to="/live"
                        className="bg-brand-red px-6 py-2 rounded text-white font-bold hover:bg-sky-600 transition-colors inline-block"
                    >
                        LIVE
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button
                        type="button"
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(!isOpen)}
                        className={`${isScrolled || !isLightPage ? 'text-white' : 'text-brand-black'} hover:text-brand-red transition-colors`}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-brand-black/95 backdrop-blur-md md:hidden flex flex-col items-center py-8 space-y-6 shadow-xl max-h-[85vh] overflow-y-auto"
                    >
                        <div className="flex flex-col items-center space-y-4 w-full">
                            {/* Who We Are Mobile */}
                            <div className="w-full flex flex-col items-center">
                                <button
                                    onClick={() => toggleSection('who-we-are')}
                                    className="flex items-center justify-center gap-2 font-semibold text-brand-red/80 uppercase tracking-widest text-sm mb-2 w-full"
                                >
                                    Who We Are
                                    <ChevronDown
                                        size={16}
                                        className={`transform transition-transform duration-200 ${activeSection === 'who-we-are' ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {activeSection === 'who-we-are' && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden flex flex-col items-center space-y-3"
                                        >
                                            <Link to="/mission" className="text-base text-gray-300 hover:text-brand-white pt-2" onClick={() => setIsOpen(false)}>Our Mission</Link>
                                            <Link to="/faith" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Our Statement of Faith</Link>
                                            <Link to="/leadership" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Our Leadership Team</Link>
                                            <Link to="/elders" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Circle of Elders</Link>
                                            <a href="https://www.pcs-fl.net/" target="_blank" rel="noopener noreferrer" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>School</a>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="w-16 h-px bg-white/20 my-2"></div>

                        <div className="flex flex-col items-center space-y-4 w-full">
                            {/* Get Connected Mobile */}
                            <div className="w-full flex flex-col items-center">
                                <button
                                    onClick={() => toggleSection('get-connected')}
                                    className="flex items-center justify-center gap-2 font-semibold text-brand-red/80 uppercase tracking-widest text-sm mb-2 w-full"
                                >
                                    Get Connected
                                    <ChevronDown
                                        size={16}
                                        className={`transform transition-transform duration-200 ${activeSection === 'get-connected' ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {activeSection === 'get-connected' && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden flex flex-col items-center space-y-3"
                                        >
                                            <Link to="/online" className="text-base text-gray-300 hover:text-brand-white pt-2" onClick={() => setIsOpen(false)}>Parkway Online</Link>
                                            <Link to="/groups" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Life Groups</Link>
                                            <Link to="/journeyland" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Journey Land</Link>
                                            <Link to="/kids" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Journey Kids</Link>
                                            <Link to="/youth" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>The Park Youth</Link>
                                            <Link to="/events" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Weekly Calendar</Link>
                                            <Link to="/upcoming-events" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Upcoming Events</Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="w-16 h-px bg-white/20 my-2"></div>
                        <div className="flex flex-col items-center space-y-4 w-full">
                            {/* Resources Mobile */}
                            <div className="w-full flex flex-col items-center">
                                <button
                                    onClick={() => toggleSection('resources')}
                                    className="flex items-center justify-center gap-2 font-semibold text-brand-red/80 uppercase tracking-widest text-sm mb-2 w-full"
                                >
                                    Resources
                                    <ChevronDown
                                        size={16}
                                        className={`transform transition-transform duration-200 ${activeSection === 'resources' ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {activeSection === 'resources' && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden flex flex-col items-center space-y-3"
                                        >
                                            <Link to="/volunteers" className="text-base text-gray-300 hover:text-brand-white pt-2" onClick={() => setIsOpen(false)}>Volunteers</Link>
                                            <Link to="/groups" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Get Connected</Link>
                                            <Link to="/sermons" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Sermons</Link>
                                            <Link to="/videos" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Videos</Link>
                                            <Link to="/gallery" className="text-base text-gray-300 hover:text-brand-white" onClick={() => setIsOpen(false)}>Gallery</Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="w-16 h-px bg-white/20 my-2"></div>
                        <button
                            onClick={() => {
                                setIsOpen(false);
                                setIsGiveModalOpen(true);
                            }}
                            className="text-lg font-semibold hover:text-brand-red uppercase"
                        >
                            GIVE
                        </button>
                        <Link
                            to="/live"
                            onClick={() => setIsOpen(false)}
                            className="w-3/4 bg-brand-red px-8 py-3 rounded text-white font-bold hover:bg-sky-600 transition-colors text-center"
                        >
                            LIVE
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>

            <GiveModal isOpen={isGiveModalOpen} onClose={() => setIsGiveModalOpen(false)} />
        </nav>
    );
};

export default Navbar;
