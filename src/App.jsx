import { useState } from 'react';
import {
  Activity, ArrowRight, Bell, ChevronDown, CircleHelp, Clock3, Crown,
  Eye, Flame, Headphones, Menu, ShieldCheck, Sparkles, Trophy, Users,
  Wallet, X, Zap
} from 'lucide-react';

const navItems = ['Arena Home', 'Live Arena', 'Arena Pools', 'Mega Jackpot', 'Communities'];

const matches = [
  { id: 1, comp: 'PREMIER LEAGUE', home: 'ARS', away: 'CHE', homeName: 'Arsenal', awayName: 'Chelsea', score: '2 — 1', time: "67'", state: 'LIVE', accent: 'red', pool: '₦8,450,000' },
  { id: 2, comp: 'PREMIER LEAGUE', home: 'MCI', away: 'LIV', homeName: 'Man City', awayName: 'Liverpool', score: '— : —', time: '20:00', state: 'UPCOMING', accent: 'blue', pool: '₦4,200,000' },
  { id: 3, comp: 'LA LIGA', home: 'RMA', away: 'BAR', homeName: 'Real Madrid', awayName: 'Barcelona', score: '— : —', time: 'Tomorrow', state: 'UPCOMING', accent: 'gold', pool: '₦6,100,000' },
];

const outcomes = [
  { name: 'Arsenal victory', sub: 'Leading outcome', width: 78, tone: 'gold', state: 'IN FRONT' },
  { name: 'Draw', sub: 'Still in contention', width: 43, tone: 'muted', state: 'CHASING' },
  { name: 'Chelsea victory', sub: 'Still in contention', width: 22, tone: 'muted', state: 'CHASING' },
];

function Brand() {
  return <div className="brand-lockup"><div className="brand-mark">F<span>.</span></div><div><div className="brand-name">FUGO <b>ARENA</b></div><div className="brand-tag">WHERE FANS ENTER THE ARENA</div></div></div>;
}

function App() {
  const [active, setActive] = useState('Arena Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAccess, setShowAccess] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(1);
  const [showDemoNotice, setShowDemoNotice] = useState(true);

  const currentMatch = matches.find(m => m.id === selectedMatch) || matches[0];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => setActive(item)}>{item}</button>)}
        </nav>
        <div className="top-actions">
          <button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i/></button>
          <button className="access-button" onClick={() => setShowAccess(true)}><Eye size={16}/> Viewing access</button>
          <button className="profile-button"><span>FA</span><ChevronDown size={14}/></button>
        </div>
      </header>

      {mobileOpen && <div className="mobile-nav">{navItems.map(item => <button key={item} onClick={() => {setActive(item);setMobileOpen(false)}}>{item}<ArrowRight size={15}/></button>)}</div>}

      <main className="main-content">
        {showDemoNotice && <div className="demo-banner"><span className="demo-dot"/> <b>PROTOTYPE ENVIRONMENT</b><span>All fixtures, scores, pool values and activity shown here are simulated demonstration data.</span><button onClick={() => setShowDemoNotice(false)} aria-label="Dismiss notice"><X size={15}/></button></div>}

        <section className="welcome-row">
          <div><div className="eyebrow"><span className="eyebrow-line"/> THE GAME IS BIGGER IN HERE</div><h1>WELCOME TO THE <em>ARENA.</em></h1><p>Watch the competition unfold. Follow every move. Find your moment.</p></div>
          <div className="welcome-actions"><button className="outline-button" onClick={() => setActive('Communities')}><Users size={16}/> Explore communities</button><button className="gold-button" onClick={() => setActive('Live Arena')}>Enter live arena <ArrowRight size={16}/></button></div>
        </section>

        <section className="hero-grid">
          <div className="hero-panel">
            <div className="hero-image-overlay"/>
            <div className="hero-topline"><span><span className="live-pulse"/> FEATURED ARENA</span><span className="hero-kicker">MATCHDAY 08 / DEMO</span></div>
            <div className="hero-copy"><div className="hero-label"><Flame size={14}/> THE MAIN EVENT</div><h2>EVERY SECOND.<br/><em>EVERY PREDICTION.</em></h2><p>One match. Thousands of predictions. One result that changes everything.</p><button className="gold-button" onClick={() => setActive('Live Arena')}>Watch the arena <ArrowRight size={16}/></button></div>
            <div className="hero-bottom"><span><Activity size={15}/> MATCH TRACKER</span><span>REAL RESULTS DRIVE THE RACE <ArrowRight size={13}/></span></div>
          </div>
          <div className="spotlight-card">
            <div className="spotlight-head"><span className="eyebrow">ARENA SPOTLIGHT</span><span className="tiny-tag">DEMO</span></div>
            <div className="spotlight-icon"><Crown size={22}/></div><h3>THE MEGA<br/>JACKPOT</h3><p>Perfect predictions.<br/>A bigger moment.</p>
            <div className="jackpot-value"><small>ILLUSTRATIVE JACKPOT</small><strong>₦24.8<span>M</span></strong></div>
            <button className="text-button" onClick={() => setActive('Mega Jackpot')}>Explore jackpot <ArrowRight size={15}/></button>
          </div>
        </section>

        <section className="stats-row">
          <div className="stat-card"><div className="stat-icon"><Activity size={17}/></div><div><small>ACTIVE ARENAS</small><strong>08</strong><span>Across today's slate</span></div></div>
          <div className="stat-card"><div className="stat-icon"><Users size={17}/></div><div><small>WATCHING NOW</small><strong>12,450</strong><span>Demo spectator count</span></div></div>
          <div className="stat-card"><div className="stat-icon"><Wallet size={17}/></div><div><small>DEMO POOL VALUE</small><strong>₦18.7M</strong><span>Accepted entries only</span></div></div>
          <div className="stat-card"><div className="stat-icon"><Trophy size={17}/></div><div><small>ARENA CHAMPIONS</small><strong>124</strong><span>Demo settled entries</span></div></div>
        </section>

        <section className="content-grid">
          <div className="section-block matches-block">
            <div className="section-heading"><div><div className="eyebrow">THE LINE-UP</div><h2>ARENAS IN PLAY <span>03</span></h2></div><button className="text-button" onClick={() => setActive('Live Arena')}>View all arenas <ArrowRight size={15}/></button></div>
            <div className="match-list">
              {matches.map(match => <button key={match.id} className={selectedMatch === match.id ? 'match-card selected' : 'match-card'} onClick={() => {setSelectedMatch(match.id);setActive('Live Arena')}}>
                <div className="match-meta"><span>{match.comp}</span><span className={match.state === 'LIVE' ? 'status-live' : 'status-upcoming'}>{match.state === 'LIVE' && <i/>}{match.state} · {match.time}</span></div>
                <div className="match-teams"><div className="team"><div className={'team-crest '+match.accent}>{match.home}</div><b>{match.homeName}</b></div><strong className="match-score">{match.score}</strong><div className="team away"><div className={'team-crest '+match.accent}>{match.away}</div><b>{match.awayName}</b></div></div>
                <div className="match-foot"><span>DEMO POOL <b>{match.pool}</b></span><span className="match-arrow"><ArrowRight size={15}/></span></div>
              </button>)}
            </div>
          </div>

          <div className="section-block live-block">
            <div className="section-heading"><div><div className="eyebrow">FOLLOW THE MOMENT</div><h2>LIVE ARENA <span className="live-word">● LIVE DEMO</span></h2></div><button className="icon-button more-button" aria-label="More options">•••</button></div>
            <div className="live-match-card">
              <div className="live-match-top"><span>{currentMatch.comp}</span><span>{currentMatch.time}</span></div>
              <div className="live-score-row"><div className="live-team"><div className={'team-crest large '+currentMatch.accent}>{currentMatch.home}</div><b>{currentMatch.homeName}</b></div><div className="score-center"><strong>{currentMatch.score}</strong><small>{currentMatch.state === 'LIVE' ? 'MATCH IN PROGRESS' : 'KICK-OFF AHEAD'}</small></div><div className="live-team"><div className={'team-crest large '+currentMatch.accent}>{currentMatch.away}</div><b>{currentMatch.awayName}</b></div></div>
              <div className="match-timeline"><span className="timeline-event goal">⚽ <b>GOAL</b> Arsenal</span><span className="timeline-line"/><span className="timeline-event">HALF TIME</span><span className="timeline-line"/><span className="timeline-event goal">⚽ <b>GOAL</b> Chelsea</span></div>
            </div>
            <div className="race-heading"><div><b>PREDICTION RACE</b><small>GROUPED BY OUTCOME</small></div><span className="demo-pill">ILLUSTRATIVE</span></div>
            <div className="outcome-list">{outcomes.map((outcome, i) => <div className="outcome-row" key={outcome.name}><div className="outcome-number">0{i+1}</div><div className="outcome-info"><div><b>{outcome.name}</b><small>{outcome.sub}</small></div><span className={i === 0 ? 'outcome-state leading' : 'outcome-state'}>{outcome.state}</span><div className="outcome-track"><i style={{width: outcome.width+'%'}}/></div></div></div>)}</div>
            <div className="live-footnote"><ShieldCheck size={15}/> Prediction status will be driven by verified match events and market rules.</div>
          </div>
        </section>

        <section className="pool-section">
          <div className="pool-intro"><div className="eyebrow">OPEN BOOK. CLEAR RULES.</div><h2>THE POOL.<br/><em>IN PLAIN SIGHT.</em></h2><p>Every accepted participant entry is accounted for. Spectator activity and viewing payments stay completely separate.</p><button className="text-button" onClick={() => setActive('Arena Pools')}>Explore pool mechanics <ArrowRight size={15}/></button></div>
          <div className="pool-card"><div className="pool-card-top"><div><small>ILLUSTRATIVE PARTICIPANT POOL</small><strong>₦10,000,000</strong></div><span className="demo-pill">DEMO</span></div><div className="allocation-bar"><i/><i/><i/><i/></div><div className="allocation-list"><div><i className="dot gold-dot"/> <span>Regular winners</span><b>70%</b></div><div><i className="dot purple-dot"/> <span>Fugo Arena revenue</span><b>10%</b></div><div><i className="dot grey-dot"/> <span>Operating expenses</span><b>10%</b></div><div><i className="dot green-dot"/> <span>Mega Jackpot rollover</span><b>10%</b></div></div><div className="spectator-separation"><Eye size={16}/><div><b>SPECTATORS ARE NOT IN THE POOL</b><small>Viewing payments never increase participant stakes or prizes.</small></div><span>₦0</span></div></div>
        </section>

        <section className="bottom-grid">
          <div className="community-card"><div className="community-art"><div className="community-orbit orbit-one"/><div className="community-orbit orbit-two"/><Users size={42}/></div><div><div className="eyebrow">YOUR PEOPLE. YOUR CLUB.</div><h3>FIND YOUR<br/><em>FOOTBALL TRIBE.</em></h3><p>Join supporter communities, follow rivalries and compete on the leaderboard.</p><button className="text-button" onClick={() => setActive('Communities')}>Explore communities <ArrowRight size={15}/></button></div></div>
          <div className="access-card"><div className="access-card-icon"><Eye size={19}/></div><div className="eyebrow">SPECTATOR ACCESS</div><h3>THE FIRST TWO<br/>VISITS ARE ON US.</h3><p>Enjoy two free visits. Verify a card for your third free visit. From your fourth visit, choose to pay before watching.</p><button className="outline-button" onClick={() => setShowAccess(true)}>Understand viewing access <ArrowRight size={15}/></button></div>
        </section>
        <footer className="footer"><Brand/><span>© 2026 Fugo Arena · Prototype experience</span><div><a href="#help"><CircleHelp size={14}/> Help centre</a><a href="#support"><Headphones size={14}/> Support</a></div></footer>
      </main>

      {showAccess && <div className="modal-backdrop" role="presentation" onMouseDown={e => {if(e.target === e.currentTarget) setShowAccess(false)}}><div className="access-modal" role="dialog" aria-modal="true" aria-labelledby="access-title"><button className="modal-close icon-button" onClick={() => setShowAccess(false)} aria-label="Close"><X/></button><div className="modal-symbol"><Eye size={22}/></div><div className="eyebrow">SPECTATOR ACCESS POLICY</div><h2 id="access-title">WATCH ON<br/><em>YOUR TERMS.</em></h2><p>Your viewing access is separate from participant entries and competition pools.</p><div className="access-steps"><div><span>01</span><b>First visit</b><strong>FREE</strong></div><div><span>02</span><b>Second visit</b><strong>FREE</strong></div><div><span>03</span><b>Third visit</b><strong>FREE + CARD VERIFICATION</strong></div><div><span>04+</span><b>From your fourth visit</b><strong>CLICK TO PAY</strong></div></div><div className="modal-note"><ShieldCheck size={16}/> No automatic card charges. You choose to pay and see the price before every paid viewing session.</div><button className="gold-button full-button" onClick={() => setShowAccess(false)}>Got it</button></div></div>}
    </div>
  );
}

export default App;