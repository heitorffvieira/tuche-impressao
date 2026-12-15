import { useEffect, useRef, useState } from 'react';
import { About, Contact, FloatingQuote, Footer, Header, Hero, Process, ProjectPage, Questions, Services, ServiceStrip } from './sections';
import { Portfolio } from './sections/Portfolio';
import { CinematicIntro } from './sections/CinematicIntro';
import { QuoteForm } from './sections/QuoteForm';
import { QuoteContext } from './components/ui';
import { useScrollReveal } from './components/useScrollReveal';
import { PORTFOLIO, SERVICES } from './data/content';

export function routeProject(pathname) {
  return PORTFOLIO.find(({ id }) => pathname.replace(/\/$/, '') === `/projetos/${id}`);
}

function Home() {
  const [selection, setSelection] = useState({});
  const main = useRef(null);
  useScrollReveal(main, '[data-scroll-reveal]');

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const project = PORTFOLIO.find(({ id }) => id === query.get('projeto'));
    const service = SERVICES.find(({ id }) => id === query.get('servico'));
    if (project || service) setSelection({ service: service?.id ?? project.service, project: project?.id });
  }, []);

  return (
    <QuoteContext.Provider value={(service, project) => setSelection({ service, project })}>
      <Header home />
      <main id="conteudo" ref={main}>
        <CinematicIntro><Hero /></CinematicIntro>
        <ServiceStrip />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <Questions />
        <QuoteForm selection={selection} />
        <Contact />
      </main>
    </QuoteContext.Provider>
  );
}

export default function App({ project, year }) {
  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      {project ? (
        <>
          <Header home={false} />
          <main id="conteudo"><ProjectPage project={project} /></main>
        </>
      ) : <Home />}
      <Footer home={!project} year={year} />
      <FloatingQuote />
    </>
  );
}
