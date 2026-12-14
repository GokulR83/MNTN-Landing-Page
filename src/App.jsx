import { useRef, useState } from 'react';
import { Nav, Footer, Hero } from './sections';
import ContentSection from './components/ContentSection';
import GuideModal from './components/GuideModal';
import TrailPath from './components/TrailPath';
import { guideSections } from './constants';

function App() {
  const [activeGuide, setActiveGuide] = useState(null);
  const trailWrapperRef = useRef(null);

  return (
    <div className="app-shell">
      <Nav />
      <main>
        <Hero />
        <div className="sections-trail-wrapper" ref={trailWrapperRef}>
          <TrailPath wrapperRef={trailWrapperRef} />
          {guideSections.map((section) => (
            <ContentSection
              key={section.id}
              item={section}
              onReadMore={setActiveGuide}
            />
          ))}
        </div>
      </main>
      <Footer />
      <GuideModal item={activeGuide} onClose={() => setActiveGuide(null)} />
    </div>
  );
}

export default App;
