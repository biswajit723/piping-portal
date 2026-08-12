"use client";
import React, { useState, useEffect } from 'react';

export default function JeetUltimatePortal() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [time, setTime] = useState(""); // শুরুতে খালি রাখলাম এরর এড়াতে
  const [mounted, setMounted] = useState(false); // মাউন্টেড চেক

  // Clock Logic with Hydration Fix
  useEffect(() => {
    setMounted(true);
    setTime(new Date().toLocaleTimeString());
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculators State
  const [inch, setInch] = useState('');
  const [od, setOd] = useState('');
  const [thk, setThk] = useState('');
  const [flow, setFlow] = useState('');

  // Calculations
  const mm = inch ? (inch * 25.4).toFixed(2) : 0;
  const weight = (od && thk) ? ((od - thk) * thk * 0.02466).toFixed(2) : 0;
  const velocity = (flow && od) ? ( (flow * 353.67) / (Math.pow(od - (thk*2 || 0), 2)) ).toFixed(2) : 0;

  // মাউন্ট হওয়ার আগে কিছু রেন্ডার করবে না (এরর ফিক্স)
  if (!mounted) return <div style={{backgroundColor: '#020617', height: '100vh'}}></div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#020617', color: '#f1f5f9', fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* Sidebar Navigation */}
      <div style={{ display: 'flex' }}>
        <aside style={{ width: '250px', backgroundColor: '#0f172a', height: '100vh', padding: '30px 20px', borderRight: '1px solid #1e293b', position: 'fixed' }}>
          <h2 style={{ color: '#38bdf8', fontSize: '1.5rem', marginBottom: '40px', fontWeight: 'bold' }}>JEET OS v1.0</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <button onClick={() => setActiveTab('dashboard')} style={sideButtonStyle(activeTab === 'dashboard')}>📊 Dashboard</button>
            <button onClick={() => setActiveTab('tools')} style={sideButtonStyle(activeTab === 'tools')}>⚙️ Engineering Tools</button>
            <button onClick={() => setActiveTab('codes')} style={sideButtonStyle(activeTab === 'codes')}>📜 Standards & Codes</button>
            <button onClick={() => setActiveTab('projects')} style={sideButtonStyle(activeTab === 'projects')}>🚀 Project Tracker</button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main style={{ marginLeft: '250px', width: '100%', padding: '40px' }}>
          
          {/* Header with Clock */}
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', backgroundColor: '#1e293b', padding: '20px', borderRadius: '15px', border: '1px solid #334155' }}>
            <div>
              <h1 style={{ fontSize: '1.8rem', color: '#fff' }}>Welcome Back, Engineer Jeet</h1>
              <p style={{ color: '#94a3b8' }}>System Status: <span style={{ color: '#4ade80' }}>● Active</span></p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#38bdf8' }}>{time}</div>
              <div style={{ color: '#64748b' }}>{new Date().toLocaleDateString('en-GB')}</div>
            </div>
          </header>

          {/* Section: Dashboard */}
          {activeTab === 'dashboard' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
              <div style={statCard('#3b82f6')}><h3>Current Project</h3><p style={{color:'#38bdf8', fontSize:'1.2rem'}}>FPSO Refurbishment</p></div>
              <div style={statCard('#a855f7')}><h3>Pending Tasks</h3><p style={{color:'#a855f7', fontSize:'1.2rem'}}>12 ISO Drawings</p></div>
              <div style={statCard('#06b6d4')}><h3>Safety Days</h3><p style={{color:'#06b6d4', fontSize:'1.2rem'}}>450 Days LTI Free</p></div>
              
              <div style={{ gridColumn: 'span 3', padding: '30px', backgroundColor: '#1e293b', borderRadius: '15px', border: '1px solid #334155' }}>
                <h3 style={{color: '#38bdf8', marginBottom: '10px'}}>Engineering Quick Note</h3>
                <p style={{ fontStyle: 'italic', color: '#cbd5e1', fontSize: '1.1rem' }}>
                  "As per ASME B31.3, the minimum hydrotest pressure for metallic piping is 1.5 times the design pressure."
                </p>
              </div>
            </div>
          )}

          {/* Section: Engineering Tools */}
          {activeTab === 'tools' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div style={toolCard()}>
                <h3>📏 Inch to MM Converter</h3>
                <label style={{fontSize:'0.9rem', color:'#94a3b8'}}>Enter Pipe Size (NPS)</label>
                <input type="number" value={inch} onChange={(e)=>setInch(e.target.value)} style={inputStyle()} placeholder="e.g. 10" />
                <div style={resultStyle}>Equivalent: {mm} mm</div>
              </div>

              <div style={toolCard()}>
                <h3>⚖️ Pipe Weight (Plain End)</h3>
                <input type="number" placeholder="OD (mm)" onChange={(e)=>setOd(e.target.value)} style={inputStyle()} />
                <input type="number" placeholder="Thickness (mm)" onChange={(e)=>setThk(e.target.value)} style={{...inputStyle(), marginTop:'10px'}} />
                <div style={resultStyle}>Result: {weight} kg/m</div>
              </div>

              <div style={{...toolCard(), gridColumn: 'span 2'}}>
                <h3>🌊 Flow Velocity (Liquid)</h3>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                  <div style={{flex: 1}}>
                    <label style={{fontSize:'0.8rem', color:'#94a3b8'}}>Flow Rate (m³/h)</label>
                    <input type="number" placeholder="e.g. 50" onChange={(e)=>setFlow(e.target.value)} style={inputStyle()} />
                  </div>
                  <div style={{flex: 1, paddingTop: '25px'}}>
                    <div style={{...resultStyle, marginTop: 0}}>Velocity: {velocity} m/s</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section: Standards */}
          {activeTab === 'codes' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={toolCard()}>
                <h4 style={{color: '#38bdf8'}}>ASME B31.3</h4>
                <p style={{fontSize: '0.9rem', color:'#94a3b8'}}>Process Piping code for refineries and chemical plants.</p>
              </div>
              <div style={toolCard()}>
                <h4 style={{color: '#38bdf8'}}>ASME B16.5</h4>
                <p style={{fontSize: '0.9rem', color:'#94a3b8'}}>Standard for Pipe Flanges and Flanged Fittings.</p>
              </div>
              <div style={toolCard()}>
                <h4 style={{color: '#38bdf8'}}>API 5L</h4>
                <p style={{fontSize: '0.9rem', color:'#94a3b8'}}>Specification for Line Pipe (Seamless & Welded).</p>
              </div>
            </div>
          )}

          {/* Section: Project Tracker */}
          {activeTab === 'projects' && (
            <div style={toolCard()}>
              <h3>Live Project Status</h3>
              <div style={{ marginTop: '25px' }}>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'5px'}}>
                  <span>Piping Stress Analysis</span>
                  <span>85%</span>
                </div>
                <div style={{ width: '100%', height: '12px', backgroundColor: '#334155', borderRadius: '10px', marginBottom: '25px' }}>
                  <div style={{ width: '85%', height: '100%', backgroundColor: '#38bdf8', borderRadius: '10px', boxShadow: '0 0 10px #38bdf8' }}></div>
                </div>

                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'5px'}}>
                  <span>Isometric Extraction</span>
                  <span>40%</span>
                </div>
                <div style={{ width: '100%', height: '12px', backgroundColor: '#334155', borderRadius: '10px' }}>
                  <div style={{ width: '40%', height: '100%', backgroundColor: '#a855f7', borderRadius: '10px', boxShadow: '0 0 10px #a855f7' }}></div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

// Custom Styles
const sideButtonStyle = (isActive) => ({
  padding: '12px 15px',
  textAlign: 'left',
  backgroundColor: isActive ? '#38bdf811' : 'transparent',
  color: isActive ? '#38bdf8' : '#94a3b8',
  border: isActive ? '1px solid #38bdf8' : '1px solid transparent',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '1rem',
  fontWeight: isActive ? 'bold' : 'normal',
  transition: '0.3s'
});

const statCard = (color) => ({
  backgroundColor: '#1e293b',
  padding: '20px',
  borderRadius: '15px',
  borderLeft: `5px solid ${color}`,
  borderRight: '1px solid #334155',
  borderTop: '1px solid #334155',
  borderBottom: '1px solid #334155',
});

const toolCard = () => ({
  backgroundColor: '#0f172a',
  padding: '25px',
  borderRadius: '15px',
  border: '1px solid #334155',
  boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
});

const inputStyle = () => ({
  width: '100%',
  padding: '12px',
  marginTop: '8px',
  borderRadius: '8px',
  border: '1px solid #334155',
  backgroundColor: '#020617',
  color: '#fff',
  outline: 'none'
});

const resultStyle = {
  marginTop: '15px',
  fontSize: '1.2rem',
  fontWeight: 'bold',
  color: '#38bdf8',
  textShadow: '0 0 5px #38bdf844'
};