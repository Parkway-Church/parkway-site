import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';

const Live = lazy(() => import('./pages/Live'));
const OurMission = lazy(() => import('./pages/OurMission'));
const Leadership = lazy(() => import('./pages/Leadership'));
const StatementOfFaith = lazy(() => import('./pages/StatementOfFaith'));
const Sermons = lazy(() => import('./pages/Sermons'));
const Videos = lazy(() => import('./pages/Videos'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Volunteers = lazy(() => import('./pages/Volunteers'));
const LifeGroups = lazy(() => import('./pages/LifeGroups'));
const ParkYouth = lazy(() => import('./pages/ParkYouth'));
const JourneyLand = lazy(() => import('./pages/JourneyLand'));
const JourneyKids = lazy(() => import('./pages/JourneyKids'));
const Events = lazy(() => import('./pages/Events'));
const UpcomingEvents = lazy(() => import('./pages/UpcomingEvents'));
const ParkwayOnline = lazy(() => import('./pages/ParkwayOnline'));
const Giving = lazy(() => import('./pages/Giving'));
const KidsVisit = lazy(() => import('./pages/KidsVisit'));
const Elders = lazy(() => import('./pages/Elders'));
const VBS = lazy(() => import('./pages/VBS'));

function App() {
  return (
    <div className="bg-brand-black min-h-screen text-white font-sans">
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-brand-black" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/online" element={<ParkwayOnline />} />
          <Route path="/live" element={<Live />} />
          <Route path="/mission" element={<OurMission />} />
          <Route path="/our-mission" element={<Navigate to="/mission" replace />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/elders" element={<Elders />} />
          <Route path="/faith" element={<StatementOfFaith />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route path="/groups" element={<LifeGroups />} />
          <Route path="/life-groups" element={<Navigate to="/groups" replace />} />
          <Route path="/youth" element={<ParkYouth />} />
          <Route path="/kids" element={<JourneyKids />} />
          <Route path="/kids-visit" element={<KidsVisit />} />
          <Route path="/journeyland" element={<JourneyLand />} />
          <Route path="/events" element={<Events />} />
          <Route path="/upcoming-events" element={<UpcomingEvents />} />
          <Route path="/giving" element={<Giving />} />
          <Route path="/vbs" element={<VBS />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
  );
}

export default App;
