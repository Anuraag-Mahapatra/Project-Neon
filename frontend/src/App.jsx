import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [stage, setStage] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [finalPassword, setFinalPassword] = useState('');
  
  const stage1BtnRef = useRef(null);

  const hints = {
    0: "SYSTEM LOCKED. Waiting for manual initialization...",
    1: "AI: They think hiding the button stops us. Press F12, inspect the button, and remove the 'disabled' attribute in the HTML.",
    2: "AI: Access Denied. Your identity is just a crumb of data. Go to the Application/Storage tab in F12. Find the 'user_role' cookie, change it to 'admin', and click Verify.",
    3: "AI: The database is gullible. We need the master key. Tell the search bar a lie that is always true. Try typing: ' OR 1=1 --",
    4: "AI: You found it, but it's obfuscated. It's not encrypted, just encoded in Base64. Open a new tab, decode the string, and enter the true password."
  };

  useEffect(() => {
    if (stage > 0 && stage < 5 && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (timeLeft === 0 && stage < 5) setStage(6);
  }, [timeLeft, stage]);

  useEffect(() => {
    const btn = stage1BtnRef.current;
    if (btn) {
      const handleClick = () => {
        document.cookie = "user_role=guest; path=/";
        setStage(2);
      };
      btn.addEventListener('click', handleClick);
      return () => btn.removeEventListener('click', handleClick);
    }
  }, [stage]);

  const checkCookie = () => {
    if (document.cookie.includes('user_role=admin')) {
      setStage(3);
    } else {
      alert("GUEST ACCOUNT. ACCESS DENIED.");
    }
  };

  const handleSearch = async () => {
    const res = await fetch(`http://localhost:5000/api/search?q=${searchQuery}`);
    const data = await res.json();
    setSearchResults(data.results || []);
    if (data.results?.some(r => r.filename === 'master_key.txt')) {
      setTimeout(() => setStage(4), 10000); 
    }
  };

  const verifyPassword = () => {
    // Matches the custom decoded Base64 string from the backend
    if (finalPassword === 'EnergyGrid2026') {
      setStage(5);
    } else {
      alert("INVALID OVERRIDE CODE.");
    }
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-dark text-neon font-mono p-8 selection:bg-neon selection:text-dark">
      <div className="flex justify-between items-center border-b border-neon pb-4 mb-8">
        <h1 className="text-3xl font-bold tracking-widest">PROJECT_NEON</h1>
        <div className={`text-4xl font-bold ${timeLeft < 60 ? 'text-red-500 animate-pulse' : ''}`}>
          T-MINUS {formatTime(timeLeft)}
        </div>
      </div>

      <div className="flex gap-8">
        <div className="w-1/3 border border-neon p-6 bg-black">
          <h2 className="text-xl mb-4 border-b border-neon inline-block">/// AI_LINK_ACTIVE</h2>
          <p className="typing-effect text-lg leading-relaxed">{hints[stage] || "SYSTEM TERMINATED."}</p>
        </div>

        <div className="w-2/3 border border-neon p-6 relative bg-black">
          
          {stage === 0 && (
            <div className="text-center mt-20">
              <button onClick={() => setStage(1)} className="px-8 py-4 border-2 border-neon text-2xl hover:bg-neon hover:text-dark transition-colors">
                INITIALIZE HACK
              </button>
            </div>
          )}

          {stage === 1 && (
            <div className="text-center mt-20">
              <p className="mb-8 text-xl">FIREWALL DETECTED. BYPASS REQUIRED.</p>
              <button 
                ref={stage1BtnRef}
                disabled 
                className="px-8 py-4 border-2 border-neon text-2xl disabled:opacity-30 disabled:cursor-not-allowed disabled:border-gray-600 disabled:text-gray-600"
              >
                INFILTRATE NETWORK
              </button>
            </div>
          )}

          {stage === 2 && (
            <div className="text-center mt-20">
              <p className="mb-8 text-xl text-red-500">ACCESS LEVEL: GUEST</p>
              <button onClick={checkCookie} className="px-8 py-4 border-2 border-neon text-xl hover:bg-neon hover:text-dark transition-colors">
                VERIFY ADMIN PRIVILEGES
              </button>
            </div>
          )}

          {stage === 3 && (
            <div className="mt-4">
              <h3 className="text-2xl mb-4">REACTOR_CORE_SEARCH</h3>
              <div className="flex gap-4 mb-8">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent border border-neon p-2 text-neon"
                  placeholder="Enter filename..."
                />
                <button onClick={handleSearch} className="px-6 py-2 border border-neon hover:bg-neon hover:text-dark">QUERY</button>
              </div>
              <div className="space-y-4">
                {searchResults.map((res, i) => (
                  <div key={i} className="border border-neon/50 p-4">
                    <div className="font-bold text-lg">{res.filename}</div>
                    <div className="text-gray-400 mt-2">{res.content}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {stage === 4 && (
            <div className="text-center mt-20">
              <h3 className="text-2xl mb-8 animate-pulse text-red-500">WARNING: CORE MELTDOWN IMMINENT</h3>
              <input 
                type="text" 
                value={finalPassword}
                onChange={(e) => setFinalPassword(e.target.value)}
                className="w-full bg-transparent border-2 border-red-500 p-4 text-red-500 text-center text-xl tracking-widest mb-8"
                placeholder="ENTER DECODED MASTER KEY"
              />
              <button onClick={verifyPassword} className="px-8 py-4 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-dark text-xl">
                ABORT LOCKDOWN
              </button>
            </div>
          )}

          {stage === 5 && (
            <div className="text-center mt-20 animate-pulse">
              <h2 className="text-6xl font-bold mb-4">SYSTEM SECURED</h2>
              <p className="text-2xl">Root access granted. Meltdown averted.</p>
              <button onClick={() => window.location.reload()} className="mt-12 px-6 py-2 border border-neon hover:bg-neon hover:text-dark">REBOOT FOR NEXT TEAM</button>
            </div>
          )}

          {stage === 6 && (
            <div className="text-center mt-20">
              <h2 className="text-6xl font-bold text-red-600 mb-4">LOCKDOWN COMPLETE</h2>
              <p className="text-2xl text-red-600">Connection severed.</p>
              <button onClick={() => window.location.reload()} className="mt-12 px-6 py-2 border border-red-600 text-red-600 hover:bg-red-600 hover:text-dark">TRY AGAIN</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}