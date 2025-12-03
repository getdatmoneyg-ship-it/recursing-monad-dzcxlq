import React, { useState, useEffect } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'research', 'media', 'education', 'teaching', 'service', 'contact'];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'media', label: 'Media' },
    { id: 'education', label: 'Education' },
    { id: 'teaching', label: 'Teaching' },
    { id: 'service', label: 'Service' },
    { id: 'contact', label: 'Contact' },
  ];

  const articles = [
     {
      year: "IN PRESS",
      title: "No (Man)Ager is an Island: Toward a Process-Oriented, Systems Approach to Leadership",
      journal: "Leadership",
      metrics: "IMPACT FACTOR: 3.4 // Q1: Sociology and Political Science",
      abstract: "This article challenges the individualistic 'Great Man' theories of organizational leadership by proposing a process-oriented systems approach. Drawing on recent empirical studies, it argues that effective leadership in complex industrial settings is best understood as a dispersed property of network density rather than a top-down trait, suggesting a re-evaluation of management training curricula."
    },
    {
      year: "2025",
      title: "What Happens to a Dream Différed? Restive Capital and the Somnambulant Worker After the Colonization of the Dreamworld",
      journal: "Journal of Political Power",
      link: "https://doi.org/10.1080/2158379X.2025.2543539",
      metrics: "IMPACT FACTOR: 1.8 // Q2",
      abstract: "Investigates the intersection of late-stage capitalism and the psychoanalytic 'dreamwork'. Drawing on critical theory, this article posits that the colonization of the subconscious by market logic has produced a 'somnambulant' workforce, where resistance is neutralized not by force, but by the pre-emption of imaginative alternatives."
    },
    {
      year: "2025",
      title: "Third Time’s the Charm: Assessing the UAW’s Decade-Long Struggle for a Union at Volkswagen",
      journal: "New Labor Forum 34:1",
      link: "https://doi.org/10.1177/10957960241299337",
      metrics: "IMPACT FACTOR: 0.9 // Q3",
      abstract: "A detailed post-mortem and analysis of the UAW's successful 2024 vote at Volkswagen Chattanooga. The paper contrasts this victory with the failures of 2014 and 2019, highlighting shifts in demographics, the impact of the 2023 Stand Up Strike, and the decline of local political hegemony in Tennessee."
    },
    {
      year: "2025",
      title: "Rank-and-file revolt: insurgency, power, and democracy in the UAW, 2019–25",
      journal: "Labor History 1–25",
      link: "https://doi.org/10.1080/0023656X.2025.2557988",
      metrics: "IMPACT FACTOR: 0.7 // Q2 (HISTORY)",
      abstract: "Chronicles the rise of the UAWD (Unite All Workers for Democracy) caucus and the implementation of 'one member, one vote'. The article argues that the corruption scandal was a catalyst, but the structural insurgency was driven by a crisis of legitimacy in the Administration Caucus and a resurgence of shop-floor militancy."
    },
    {
      year: "2025",
      title: "Neither chains nor networks: Modeling ambivalence in the US automotive sector",
      journal: "Human Geography",
      link: "https://doi.org/10.1177/19427786251392809",
      metrics: "IMPACT FACTOR: 4.2 // Q1",
      abstract: "Challenges standard Global Value Chain (GVC) models by introducing 'ambivalence' as a structural feature of the US auto industry. Using data from Southern assembly plants, it maps how suppliers exist in a state of suspended agency, neither fully integrated nor fully independent, creating unique vulnerabilities for labor organizing."
    },
    {
      year: "2024",
      title: "Between panopticon and synopticon in the late period films of Stéphane Brizé",
      journal: "Jump Cut: A Review of Contemporary Media 62",
      link: "https://ejumpcut.org/archive/JC62.2024/AbrahamWalker/index.html",
      metrics: "SJR RANK: Q1 (FILM)",
      abstract: "Analyzes the depiction of labor surveillance in Brizé's 'The Measure of a Man' and 'At War'. The paper argues Brizé moves beyond Foucault's panopticon to illustrate a 'synopticon' where the many watch the few, yet power remains concentrated, illustrating the visual economy of modern managerial control."
    },
    {
      year: "2023",
      title: "Unionization at Volkswagen Chattanooga: A Postmortem",
      journal: "Labor Studies Journal 48:2",
      link: "https://doi.org/10.1177/0160449X231162593",
      metrics: "IMPACT FACTOR: 1.2 // Q2",
      abstract: "A critical examination of the failed 2019 unionization drive. This study identifies the 'culture of fear' and the intervention of state politicians as key variables, but also critiques the UAW's 'neutrality' strategy, suggesting that collaborative frameworks failed to galvanize an adversarial workforce."
    },
    {
      year: "2014",
      title: "What Can a Crowd Do? Revisting Tarde after the Demise of the Public",
      journal: "Distinktion: Journal of Social Theory 14:2",
      link: "https://doi.org/10.1080/1600910X.2013.812534",
      metrics: "IMPACT FACTOR: 1.0 // Q3",
      abstract: "Revisits Gabriel Tarde's sociology of imitation in the context of digital social networks. It argues that the 'public' as a deliberative body has been supplanted by the 'crowd' as a contagious viral entity, necessitating new categories for political organization."
    },
    {
      year: "2012",
      title: "Labor of Recombination",
      journal: "Subjectivity 5:1",
      link: "https://doi.org/10.1057/sub.2011.26",
      metrics: "IMPACT FACTOR: 1.8 // Q2",
      abstract: "Explores the subjective experience of precarious cognitive labor. The 'labor of recombination' refers to the constant, unpaid work of assembling fragmented gigs, skills, and networks into a coherent professional identity, arguing this is the primary mode of value extraction in the creative economy."
    },
    {
      year: "2011",
      title: "Creativity Loves Constraints: The Paradox of Google’s 20% Time",
      journal: "Ephemera: theory and politics in organization 11:4",
      link: "https://www.ephemerajournal.org/sites/default/files/11-4walker.pdf",
      metrics: "IMPACT FACTOR: 1.9 // Q2",
      abstract: "Deconstructs the famous management policy of allowing engineers to spend 20% of their time on personal projects. The paper argues this is not a liberation from work, but a colonization of leisure, capturing the employee's entire cognitive surplus for the firm."
    },
    {
      year: "2009",
      title: "New Retail Capital and Neighborhood Change: Boutiques and Gentrification in New York City",
      journal: "City & Community 8:1",
      note: "Co-authored with Zukin, Sharon, et al.",
      link: "https://doi.org/10.1111/j.1540-6040.2009.01269.x",
      metrics: "IMPACT FACTOR: 2.4 // Q1",
      abstract: "A seminal study on commercial gentrification in Harlem and Williamsburg. It identifies 'boutiques' not just as retail outlets, but as pioneers of aesthetic consumption that reshape neighborhood identity, displace long-term residents, and pave the way for large-scale real estate capital."
    }
  ];

  const underReview = [
    {
      title: "Holding the Faculty to Ac(count): From Audit Culture to Participatory Taylorism",
      journal: "Management Learning",
      status: "Under Review",
      metrics: "IMPACT FACTOR: 3.5 // Q1",
      abstract: "Critiques the neoliberal university's use of audit metrics, arguing they function as a form of 'participatory Taylorism' that alienates academic labor."
    },
    {
      title: "Immanent Alterity: Critical Organizational History and Counter-Hegemonic Organizing in the Throes of Power",
      journal: "Journal of Management History",
      status: "Under Review",
      metrics: "IMPACT FACTOR: 1.1 // Q3",
      abstract: "Explores how counter-hegemonic organizations can survive within dominant power structures without being co-opted, using a critical historical lens."
    },
    {
      title: "The Darkside of Spillover: Arbitraging Solidarity Across the New International Division of Labor",
      journal: "Global Labour Journal",
      status: "Revise & Resubmit",
      metrics: "IMPACT FACTOR: 1.6 // Q2",
      abstract: "Analyzes the negative externalities of transnational labor solidarity, questioning whether gains in the Global North can displace precarity to the Global South."
    },
    {
      title: "Power in Difference: The Primacy of Organizational Dissensus for Structural Change",
      journal: "Journal of Organizational Change Management",
      status: "Revise & Resubmit (2x)",
      metrics: "IMPACT FACTOR: 2.7 // Q2",
      abstract: "Argues that organizational conflict (dissensus), rather than consensus, is the primary driver of meaningful structural change in labor unions."
    },
    {
      title: "Holding Labor to Ac(count): Quiet Quitting and the Limits of the Post-Work Imaginary",
      journal: "Critical Perspectives on Accounting",
      status: "Revise & Resubmit (2x)",
      metrics: "IMPACT FACTOR: 3.9 // Q1",
      abstract: "Examines 'quiet quitting' not as a trend but as a form of labor resistance, analyzing its limits within the broader post-work political imaginary."
    }
  ];

  const mediaPlaceholders = [
    {
      type: "Media Appearance",
      title: "North Carolina Amazon labor organizers challenge union election loss",
      description: "Commentary on the ongoing challenges and legal strategies facing labor organizers in North Carolina's logistics sector.",
      outlet: "NC Newsline",
      date: "May 10, 2025",
      link: "https://ncnewsline.com/2025/05/10/north-carolina-amazon-labor-organizers-challenge-union-election-loss/"
    },
    {
      type: "Policy Analysis",
      title: "Public Officials Should Use Their Bully Pulpit To Support Worker Organizing and Bargaining",
      description: "Analysis on the role of political leadership in galvanizing worker organizing efforts.",
      outlet: "Center for American Progress",
      date: "2024",
      link: "https://www.americanprogress.org/article/public-officials-should-use-their-bully-pulpit-to-support-worker-organizing-and-bargaining/"
    },
    {
      type: "Media Appearance",
      title: "UAW Loses Union Vote at Mercedes Plant in Alabama",
      description: "Quoted in Michael Colias's coverage of the union vote results.",
      outlet: "Wall Street Journal",
      date: "May 17, 2024"
    },
    {
      type: "Media Appearance",
      title: "Mercedes union vote fails: What challenges could mean to the final outcome",
      description: "Interviewed by Hannah Denham on the implications of the vote results.",
      outlet: "AL.com",
      date: "May 17, 2024"
    },
    {
      type: "Commentary",
      title: "Expert Commentary on UAW Strategies",
      description: "Available for analysis and commentary on labor union strategies, the automotive industry in the South, and workforce development.",
      date: "Ongoing"
    }
  ];

  return (
    <div className="min-h-screen bg-black font-mono text-stone-400 selection:bg-amber-900 selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 z-50 border-b-2 border-stone-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-amber-700 animate-pulse"></div>
              <span className="text-lg font-bold text-stone-200 tracking-tighter uppercase">
                Walker <span className="text-amber-700">::</span> Sociology
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex gap-6">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-amber-500 hover:underline decoration-2 underline-offset-4 ${
                      activeSection === item.id ? 'text-amber-600' : 'text-stone-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Social Text Links */}
              <div className="flex gap-4 border-l border-stone-800 pl-8">
                <a href="https://www.academia.edu/" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-stone-500 hover:text-amber-500 transition-colors uppercase tracking-widest">
                  [ Academia.edu ]
                </a>
                <a href="https://www.researchgate.net/" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-stone-500 hover:text-amber-500 transition-colors uppercase tracking-widest">
                  [ ResearchGate ]
                </a>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-stone-500 hover:text-amber-500">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-stone-950 border-b border-stone-800 p-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-sm font-bold uppercase tracking-widest text-stone-400 hover:text-amber-500"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col gap-4 pt-4 border-t border-stone-800 mt-2">
                 <a href="https://www.academia.edu/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-stone-500 hover:text-amber-500 transition-colors uppercase tracking-widest">
                  [ Academia.edu ]
                </a>
                <a href="https://www.researchgate.net/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-stone-500 hover:text-amber-500 transition-colors uppercase tracking-widest">
                  [ ResearchGate ]
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-20 border-b-4 border-stone-900 bg-neutral-950 relative">
        <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
          <div className="border-l-4 border-stone-800 pl-8 md:pl-16 py-12 flex flex-col md:flex-row items-center gap-12">
            
            {/* Image Container */}
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-sm bg-zinc-800 flex items-center justify-center shrink-0 border-2 border-stone-800 shadow-2xl overflow-hidden relative group">
               {/* Industrial Frame Corners */}
               <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-amber-500/50 z-20"></div>
               <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-amber-500/50 z-20"></div>
               <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-amber-500/50 z-20"></div>
               <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-amber-500/50 z-20"></div>
               
               {/* Profile Image */}
               <img 
                src="Abraham Walker.jpg" 
                alt="Abraham Walker" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
               />
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="mb-4 text-xs font-bold text-amber-800 tracking-[0.2em] uppercase">
                Academic Personnel
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-stone-200 tracking-tighter mb-6 uppercase leading-[0.85]">
                Abraham<br/>Walker<span className="text-amber-700">.</span>
              </h1>
              <div className="space-y-2 mb-12">
                <p className="text-xl md:text-2xl text-amber-600 font-bold uppercase tracking-widest">
                  Assistant Professor of Sociology
                </p>
                <p className="text-lg text-stone-500 uppercase tracking-widest">
                  Fayetteville State University // NC
                </p>
              </div>
              
              <div className="flex flex-col md:flex-row gap-6 justify-center md:justify-start">
                <button onClick={() => scrollToSection('contact')} className="bg-amber-900/20 border-2 border-amber-800 text-amber-500 hover:bg-amber-800 hover:text-black px-8 py-4 font-bold uppercase tracking-widest transition-all text-sm">
                  Contact
                </button>
                <button onClick={() => scrollToSection('research')} className="border-2 border-stone-700 text-stone-400 hover:border-stone-400 hover:text-stone-200 px-8 py-4 font-bold uppercase tracking-widest transition-all text-sm">
                  View Publications
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Grid Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 border-b-4 border-stone-900 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end gap-4 mb-16 border-b border-stone-800 pb-4">
            <h2 className="text-4xl font-black text-stone-300 uppercase tracking-tighter">01 // Background</h2>
            <div className="mb-2 h-2 flex-grow bg-stone-900/50">
                <div className="h-full w-1/3 bg-amber-900/30"></div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-1 gap-12">
            <div className="space-y-8">
              <p className="text-xl leading-relaxed text-stone-400 border-l-2 border-amber-900/50 pl-6 max-w-3xl">
                I am a sociologist specializing in labor movements, social theory, and the sociology of work. My research specifically investigates the intersection of insurgency, contention, and unionism, with a focus on the automotive industry in the American South.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-32 border-b-4 border-stone-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end gap-4 mb-16 border-b border-stone-800 pb-4">
            <h2 className="text-4xl font-black text-stone-300 uppercase tracking-tighter">02 // Research</h2>
            <div className="mb-2 h-2 flex-grow bg-stone-900/50">
                <div className="h-full w-2/3 bg-amber-900/30"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Book Feature */}
            <div className="lg:col-span-4">
              <div className="border-4 border-amber-900/30 bg-black p-8 sticky top-32">
                <div className="bg-amber-900/20 text-amber-600 text-xs font-bold px-2 py-1 mb-6 inline-block uppercase tracking-widest border border-amber-900/50">
                  Forthcoming 2026
                </div>
                <h3 className="text-3xl font-black text-stone-200 mb-4 uppercase leading-none">Reassembling<br/>the UAW</h3>
                <p className="text-sm text-stone-400 mb-8 border-l-2 border-stone-800 pl-4 uppercase tracking-wide">
                  Insurgency, Contention and the Struggle for Unionism in the American South
                </p>
                <div className="text-xs font-bold text-stone-600 border-t border-stone-800 pt-4 uppercase">
                  Publisher: Temple University Press
                </div>
              </div>
            </div>

            {/* Articles List */}
            <div className="lg:col-span-8 space-y-16">
              
              {/* Published Works */}
              <div className="space-y-12">
                <div className="flex items-center justify-between border-b border-stone-800 pb-2 mb-8">
                  <h3 className="text-sm font-bold text-stone-500 uppercase tracking-widest">Selected Publications</h3>
                  <span className="text-xs text-amber-900 font-bold">Count: {articles.length}</span>
                </div>
                
                {articles.map((pub, idx) => (
                  <div key={idx} className="group relative pl-8 border-l border-stone-800 hover:border-amber-700 transition-colors duration-300">
                    <span className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-black border border-stone-600 group-hover:bg-amber-600 transition-colors"></span>
                    
                    <div className="flex flex-col gap-2 mb-3">
                      <span className="text-xs font-bold text-amber-700 tracking-widest">{pub.year}</span>
                      <h4 className="text-lg font-bold text-stone-200 uppercase leading-tight group-hover:text-amber-500 transition-colors">
                        {pub.title}
                      </h4>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 items-center text-xs font-bold text-stone-500 mb-4 uppercase">
                      <span>{pub.journal} {pub.note && ` // ${pub.note}`}</span>
                      {pub.metrics && (
                        <span className="text-amber-800 border border-amber-900/30 px-2 py-0.5 bg-amber-900/10">
                          {pub.metrics}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-stone-400 leading-relaxed border-t border-stone-900 pt-4 opacity-80 group-hover:opacity-100 transition-opacity">
                      <span className="font-bold text-stone-600 mr-2">ABSTRACT:</span>
                      {pub.abstract}
                    </p>

                    {pub.link && (
                      <a href={pub.link} className="inline-block mt-4 text-xs font-bold text-amber-800 hover:text-amber-500 uppercase tracking-widest transition-colors" target="_blank" rel="noopener noreferrer">
                        &gt;&gt; Access Source
                      </a>
                    )}
                  </div>
                ))}
              </div>

              {/* Under Review */}
              <div className="space-y-12 pt-8">
                <div className="flex items-center justify-between border-b border-stone-800 pb-2 mb-8">
                  <h3 className="text-sm font-bold text-stone-500 uppercase tracking-widest">Under Review & Working Papers</h3>
                  <span className="text-xs text-amber-900 font-bold">Count: {underReview.length}</span>
                </div>

                {underReview.map((pub, idx) => (
                  <div key={idx} className="group relative pl-8 border-l border-stone-800 border-dashed hover:border-amber-700/50 transition-colors duration-300">
                    <span className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-700 group-hover:bg-amber-900 transition-colors"></span>
                    
                    <div className="flex flex-col gap-2 mb-3">
                      <span className="text-xs font-bold text-stone-600 tracking-widest uppercase border border-stone-800 self-start px-2 py-0.5">{pub.status}</span>
                      <h4 className="text-lg font-bold text-stone-400 uppercase leading-tight group-hover:text-stone-200 transition-colors">
                        {pub.title}
                      </h4>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 items-center text-xs font-bold text-stone-600 mb-4 uppercase">
                      <span>Target: {pub.journal}</span>
                      {pub.metrics && (
                         <span className="text-stone-700 border border-stone-800 px-2 py-0.5">
                          {pub.metrics}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-stone-500 leading-relaxed border-t border-stone-900 pt-4 opacity-70 group-hover:opacity-100 transition-opacity">
                      {pub.abstract}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section id="media" className="py-32 border-b-4 border-stone-900 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end gap-4 mb-16 border-b border-stone-800 pb-4">
            <h2 className="text-4xl font-black text-stone-300 uppercase tracking-tighter">03 // Media</h2>
            <div className="mb-2 h-2 flex-grow bg-stone-900/50"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1px bg-stone-900 border border-stone-900">
            {mediaPlaceholders.map((item, idx) => (
              <div key={idx} className="bg-black p-8 hover:bg-stone-950 transition-colors">
                <div className="mb-6 text-xs font-bold text-stone-600 uppercase tracking-widest border border-stone-800 inline-block px-2 py-1">
                  {item.type}
                </div>
                <h4 className="font-bold text-stone-200 mb-4 uppercase leading-tight">{item.title}</h4>
                <p className="text-xs text-stone-500 mb-8 leading-relaxed">{item.description}</p>
                <div className="mt-auto pt-4 border-t border-stone-900 flex justify-between text-xs font-bold text-amber-800 uppercase">
                   <span>{item.outlet}</span>
                   <span>{item.date}</span>
                </div>
                {item.link && (
                    <a href={item.link} className="block mt-4 text-[10px] font-bold text-stone-600 hover:text-amber-600 uppercase tracking-widest transition-colors text-right" target="_blank" rel="noopener noreferrer">
                    [ Read Source ]
                    </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section (New Placement) */}
      <section id="education" className="py-32 border-b-4 border-stone-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end gap-4 mb-16 border-b border-stone-800 pb-4">
            <h2 className="text-4xl font-black text-stone-300 uppercase tracking-tighter">04 // Education</h2>
            <div className="mb-2 h-2 flex-grow bg-stone-900/50">
               <div className="h-full w-1/3 bg-amber-900/30"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
             <div className="border border-stone-800 bg-black p-8 relative">
                <div className="absolute top-0 right-0 p-2 text-xs font-bold text-stone-600 border-l border-b border-stone-800">2021</div>
                <h3 className="text-2xl font-bold text-amber-600 mb-2 uppercase">Ph.D. Sociology</h3>
                <p className="text-sm font-bold text-stone-500 uppercase tracking-widest mb-6">CUNY Graduate Center</p>
                <div className="text-xs text-stone-400 border-l-2 border-stone-800 pl-4">
                  <span className="block font-bold text-stone-600 mb-1">DISSERTATION:</span>
                  "Which Way South? A Chronicle of the Autoworkers’ Ill-Fated Quest for a Land Route from Detroit to Chattanooga"
                </div>
             </div>

             <div className="border border-stone-800 bg-black p-8 opacity-75 relative">
                <div className="absolute top-0 right-0 p-2 text-xs font-bold text-stone-600 border-l border-b border-stone-800">2021</div>
                <h3 className="text-2xl font-bold text-stone-400 mb-2 uppercase">M.Phil. Sociology</h3>
                <p className="text-sm font-bold text-stone-600 uppercase tracking-widest">CUNY Graduate Center</p>
             </div>
          </div>
        </div>
      </section>

      {/* Teaching Section */}
      <section id="teaching" className="py-32 border-b-4 border-stone-900 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end gap-4 mb-16 border-b border-stone-800 pb-4">
            <h2 className="text-4xl font-black text-stone-300 uppercase tracking-tighter">05 // Teaching</h2>
            <div className="mb-2 h-2 flex-grow bg-stone-900/50"></div>
          </div>

          <div className="max-w-2xl">
            <div className="border-l-4 border-amber-900 pl-8 py-2">
              <h3 className="text-xl font-bold text-stone-400 mb-8 uppercase tracking-widest">
                Fayetteville State University
              </h3>
              <ul className="space-y-6">
                {['Principles of Sociology', 'Social Statistics', 'Social Research Methods'].map((course, i) => (
                  <li key={i} className="flex items-center gap-6 text-stone-300 group cursor-default">
                    <span className="text-xs font-bold text-stone-600 group-hover:text-amber-600 transition-colors">0{i+1}</span>
                    <span className="text-lg font-bold uppercase tracking-tight group-hover:translate-x-2 transition-transform">{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service Section */}
      <section id="service" className="py-32 border-b-4 border-stone-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end gap-4 mb-16 border-b border-stone-800 pb-4">
            <h2 className="text-4xl font-black text-stone-300 uppercase tracking-tighter">06 // Service & Awards</h2>
            <div className="mb-2 h-2 flex-grow bg-stone-900/50"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-xs font-bold text-amber-800 mb-8 uppercase tracking-widest border-b border-stone-900 pb-2">Active Grants</h3>
              <div className="space-y-8">
                <div className="border border-stone-800 p-6 hover:border-stone-600 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-stone-500">2025-26</span>
                    <span className="text-xs font-bold text-amber-700">Fellowship</span>
                  </div>
                  <h4 className="font-bold text-stone-200 uppercase mb-2">ChainGE Lab</h4>
                  <p className="text-xs text-stone-500">Labor Law for a Global Value Chain Economy</p>
                </div>
                <div className="border border-stone-800 p-6 hover:border-stone-600 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-stone-500">2024-25</span>
                    <span className="text-xs font-bold text-stone-500">Grant</span>
                  </div>
                  <h4 className="font-bold text-stone-200 uppercase mb-2">NC Collaboratory</h4>
                  <p className="text-xs text-stone-500">“North Carolina’s Green Transition: Measuring Social and Political Inputs on Workforce Preparedness in the Emergent EV Sector”</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-amber-800 mb-8 uppercase tracking-widest border-b border-stone-900 pb-2">Service</h3>
              <ul className="space-y-8">
                <li className="flex flex-col gap-1">
                  <strong className="text-stone-300 uppercase">AI Task Force</strong>
                  <span className="text-xs text-stone-600">Fayetteville State University // 2024</span>
                </li>
                 <li className="flex flex-col gap-1">
                  <strong className="text-stone-300 uppercase">Executive Committee</strong>
                  <span className="text-xs text-stone-600">NC Sociological Association // 2024-25</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-stone-200 mb-16 uppercase tracking-tighter">Contact</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="border-2 border-stone-800 p-8 hover:bg-stone-900 transition-colors">
              <h3 className="text-xs font-bold text-amber-800 mb-4 uppercase tracking-widest">Email</h3>
              <a href="mailto:awalker27@uncfsu.edu" className="text-stone-300 hover:text-white font-bold uppercase tracking-wider text-sm">
                awalker27@uncfsu.edu
              </a>
            </div>

            <div className="border-2 border-stone-800 p-8 hover:bg-stone-900 transition-colors">
              <h3 className="text-xs font-bold text-amber-800 mb-4 uppercase tracking-widest">Office</h3>
              <p className="text-stone-400 text-xs font-bold uppercase leading-relaxed">
                Dept. of Sociology<br/>
                Fayetteville State University<br/>
                Fayetteville, NC
              </p>
            </div>
          </div>
          
          <div className="mt-20 flex justify-center gap-8">
            <a href="https://www.academia.edu/" className="text-xs font-bold text-stone-600 hover:text-amber-600 uppercase tracking-widest transition-colors">[ Academia.edu ]</a>
            <a href="https://www.researchgate.net/" className="text-xs font-bold text-stone-600 hover:text-amber-600 uppercase tracking-widest transition-colors">[ ResearchGate ]</a>
          </div>

          <div className="mt-20 border-t border-stone-900 pt-8">
            <p className="text-[10px] text-stone-700 uppercase tracking-widest">
              &copy; {new Date().getFullYear()} Abraham Walker
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;