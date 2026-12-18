import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const promises = [
  ['I will make time, not just find it.', 'You should not have to compete with my work, deadlines, or distractions to feel important.'],
  ['I will listen with my whole attention.', 'When you tell me about your day, your worries, or the little things, I want to be present.'],
  ['I will keep choosing us.', 'Distance may change our routine. It will never be an excuse to stop showing up.'],
  ['I will love you in the small ways.', 'A check-in, a call, remembering a detail, asking how you really are. The little things are the big things.'],
];

function Heart({ className='' }) { return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" fill="currentColor"/></svg> }

function App() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [answer, setAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [caught, setCaught] = useState([]);
  const [opened, setOpened] = useState([]);

  const heartPositions = [{left:'12%',top:'15%'},{left:'68%',top:'18%'},{left:'38%',top:'44%'},{left:'80%',top:'62%'},{left:'18%',top:'72%'},{left:'55%',top:'78%'}];
  const messages = [
    'You are not asking for too much. You are asking to be loved with care.',
    'I miss the ordinary moments with you—the ones that quietly become my favourite memories.',
    'I want to be the person you can tell everything to, not someone you have to wait for.',
    'Even on busy days, there is a place in my heart that is only yours.',
    'I am proud of you, of your effort, and of the future you are building.',
    'If Gurgaon becomes our chapter, I hope it is filled with walks, chai, hugs, and us.',
  ];

  return <main>
    <div className="top-note"><span className="tiny-heart"><Heart/></span> a little something, made just for you</div>
    <section className="hero" id="home">
      <div className="floating flower f1">✿</div><div className="floating flower f2">✿</div>
      <div className="hero-art">
        <div className="sun"></div><div className="cloud cloud1"></div><div className="cloud cloud2"></div>
        <div className="hill hill-back"></div><div className="hill hill-front"></div>
        <div className="couple"><span className="person p1"></span><span className="person p2"></span><span className="hug-heart"><Heart/></span></div>
      </div>
      <p className="eyebrow">TO MY FAVOURITE PERSON</p>
      <h1>For you,<br/><em>Aditi.</em></h1>
      <p className="hero-copy">I have a few things in my heart<br/>that I should have said sooner.</p>
      <a className="pill primary" href="#letter">Read my little letter <span>↓</span></a>
      <div className="scroll-hint">take your time · this is yours</div>
    </section>

    <section className="section letter-section" id="letter">
      <div className="section-kicker">01 / FROM MY HEART</div>
      <h2>An apology<br/><em>that means it.</em></h2>
      <div className="envelope-wrap">
        <button className={`envelope ${letterOpen?'opened':''}`} onClick={()=>setLetterOpen(v=>!v)} aria-label="Open or close the letter">
          <div className="letter-paper"><span className="letter-title">My Aditi,</span><span className="letter-lines">I am sorry.<br/>I love you.<br/>I am here.</span></div>
          <div className="env-back"></div><div className="env-flap"></div><div className="env-front"></div><div className="env-seal"><Heart/></div>
        </button>
        <p className="tap-note">{letterOpen ? 'Your letter is open.' : 'Tap the envelope to open your letter'}</p>
      </div>
      {letterOpen && <div className="long-letter fade-in">
        <p>My love,</p>
        <p>I know that lately I haven't been giving you the attention and care you deserve. I have been caught up in things, and somewhere in all of that, I let you feel less loved than you are. I am genuinely sorry.</p>
        <p>You should never have to wonder whether you matter to me. You do. So much. You deserve the calls that don't feel rushed, the messages that make you smile, the patience to hear about your day, and the feeling that your person is right there—even when the miles say otherwise.</p>
        <p>I don't want to use a pretty website to replace the effort I owe you. I want this to be a reminder, and I want my actions from here to say the same thing: I am listening, I am learning, and I want to do better.</p>
        <p>I love you, Aditi. I am sorry for the moments I made you feel alone. You are my person, and I want to take care of what we have.</p>
        <p className="signoff">Always yours,<br/><em>Arnav</em></p>
      </div>}
    </section>

    <section className="section blush" id="feelings">
      <div className="section-kicker">02 / THE THINGS I MEAN</div>
      <h2>Little reminders<br/><em>for your heart.</em></h2>
      <p className="section-intro">Tap each note whenever you need to hear something soft and true.</p>
      <div className="note-grid">{messages.map((msg,i)=><button key={i} className={`note-card ${opened.includes(i)?'revealed':''}`} onClick={()=>setOpened(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}>
        <span className="note-number">A LITTLE NOTE · 0{i+1}</span><span className="note-symbol">{opened.includes(i)?<Heart/>:'✧'}</span>
        {opened.includes(i)?<span className="note-message fade-in">{msg}</span>:<span className="note-prompt">A thought for you<br/><small>tap to unfold</small></span>}
      </button>)}</div>
    </section>

    <section className="section" id="distance">
      <div className="section-kicker">03 / NO MATTER THE MILES</div>
      <h2>Different cities.<br/><em>Same heart.</em></h2>
      <div className="distance-art"><div className="city city-a"><span>PRAYAGRAJ</span><i></i><i></i><i></i></div><div className="route"><div className="route-line"></div><Heart/><span>still us</span></div><div className="city city-b"><span>GURGAON</span><i></i><i></i><i></i></div></div>
      <div className="warm-copy">
        <p>There is a lot ahead of us. My KPMG chapter, your PwC AC chapter, new routines, new responsibilities, and maybe the beautiful possibility of being in the same city.</p>
        <p>I hope Gurgaon becomes a place where distance gets smaller. But even if life places us somewhere else for a while, I want you to know that my commitment to you is not tied to a pin on a map.</p>
        <p>I will keep reaching for you. I will keep making space for us. I want to build a future where we both grow into everything we dream of, and still come home to each other.</p>
      </div>
      <div className="quote-card"><Heart/><blockquote>“I don't just want you in the easy parts of my life. I want to keep choosing you through every version of it.”</blockquote><span>— Arnav, to Aditi</span></div>
    </section>

    <section className="section blush" id="promises">
      <div className="section-kicker">04 / MY PROMISES</div>
      <h2>Love should feel<br/><em>like effort.</em></h2>
      <p className="section-intro">Not grand words once. Small, steady things—again and again.</p>
      <div className="promise-list">{promises.map(([title,desc],i)=><div className="promise" key={title}><div className="promise-check"><Heart/></div><div><h3>{title}</h3><p>{desc}</p></div><span className="promise-no">0{i+1}</span></div>)}</div>
    </section>

    <section className="section game-section" id="game">
      <div className="section-kicker">05 / A TINY LOVE GAME</div>
      <h2>Catch a few<br/><em>hearts for me?</em></h2>
      <p className="section-intro">A tiny game, because I still want to make you smile. Tap the floating hearts.</p>
      <div className="game-board">
        {!gameStarted ? <div className="game-start"><Heart/><p>There are 6 little hearts waiting for you.</p><button className="pill primary" onClick={()=>setGameStarted(true)}>Let's play</button></div> :
          caught.length===6 ? <div className="game-finish fade-in"><div className="big-heart"><Heart/></div><h3>You caught them all.</h3><p>Every single one was meant for you.</p><button className="pill secondary" onClick={()=>{setCaught([]);setScore(0);setGameStarted(false)}}>Play again</button></div> :
          heartPositions.map((pos,i)=>!caught.includes(i)&&<button key={i} className="game-heart" style={pos} onClick={()=>{setCaught(c=>[...c,i]);setScore(s=>s+1)}} aria-label="Catch a heart"><Heart/></button>)
        }
        {gameStarted&&caught.length<6&&<div className="score">{score} / 6 hearts</div>}
      </div>
    </section>

    <section className="section last-section" id="question">
      <div className="flower-ring">✿</div>
      <div className="section-kicker">06 / ONE LAST THING</div>
      <h2>Can I keep<br/><em>loving you better?</em></h2>
      <p className="question-copy">Not asking you to forget how you felt. Just asking for the chance to show you, with time and consistency, that I can do better.</p>
      <div className="answer-buttons"><button className="pill primary" onClick={()=>setAnswer('yes')}>Okay, my love.</button><button className="pill secondary" onClick={()=>setAnswer('talk')}>I still need to talk.</button></div>
      {answer && <div className="answer-message fade-in">{answer==='yes'?'Thank you for giving us space to grow. I will treasure it—and I will show up.':'I want to listen. Your feelings matter, and I will make room for every word. No rushing, no defensiveness.'}</div>}
      <div className="final-note"><Heart/><p>Whatever tomorrow looks like,<br/>I am grateful that my heart found you.</p><span>made with love, just for Aditi</span></div>
    </section>
    <footer>one little website · one very big love <Heart/></footer>
    <nav className="bottom-nav"><a href="#letter">Letter</a><a href="#feelings">Notes</a><a href="#distance">Us</a><a href="#game">Game</a><a href="#question">Ask</a></nav>
  </main>
}

createRoot(document.getElementById('root')).render(<App />);
