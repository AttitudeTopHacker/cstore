import React from 'react';
import { 
  BookOpen, Sparkles, Upload, ArrowRight, CheckCircle2, 
  Rocket, Key, Layers, RefreshCw, FileText, HelpCircle, 
  GitBranch, ExternalLink, HardDrive, Zap, Smartphone,
  Package, History, ShieldCheck
} from 'lucide-react';

const Docs = () => {
  return (
    <div className="docs-page fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* ── 1. Hero Header ──────────────────────────────────────────────────── */}
      <div style={{ textAlign: 'center', margin: '1rem 0 2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '4px 14px', borderRadius: '20px', background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.25)', marginBottom: '0.85rem' }}>
          <BookOpen size={14} color="#a5b4fc" />
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#a5b4fc', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Official Platform Guide
          </span>
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.85rem)', fontWeight: 800, color: 'white', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          CStore Publisher Documentation
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '700px', margin: '0.75rem auto 0', lineHeight: 1.65 }}>
          Everything you need to know about publishing Android apps, launching Coming Soon teasers, importing GitHub releases, and 500MB chunked storage.
        </p>
      </div>

      {/* ── 2. Core Architecture Highlights ────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
        
        {/* Card 1 */}
        <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(99, 102, 241, 0.25)', background: 'linear-gradient(145deg, rgba(99, 102, 241, 0.04) 0%, rgba(15, 23, 42, 0.7) 100%)' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a5b4fc', marginBottom: '1rem' }}>
            <Zap size={22} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'white', marginBottom: '0.45rem' }}>
            Direct Storage Engine
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6, margin: 0 }}>
            100% direct client-to-storage pipeline. APKs upload and stream straight through Supabase Object Storage, bypassing intermediary servers for maximum speed and reliability.
          </p>
        </div>

        {/* Card 2 */}
        <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(168, 85, 247, 0.25)', background: 'linear-gradient(145deg, rgba(168, 85, 247, 0.04) 0%, rgba(15, 23, 42, 0.7) 100%)' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c084fc', marginBottom: '1rem' }}>
            <HardDrive size={22} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'white', marginBottom: '0.45rem' }}>
            Parallel 500MB Chunking
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6, margin: 0 }}>
            Files exceeding 9MB are sliced into binary parts and uploaded in parallel streams. Downloads reassemble chunks in-memory via HTML5 Blob streams with real-time progress.
          </p>
        </div>

        {/* Card 3 */}
        <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.25)', background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.04) 0%, rgba(15, 23, 42, 0.7) 100%)' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399', marginBottom: '1rem' }}>
            <Rocket size={22} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'white', marginBottom: '0.45rem' }}>
            Concept 2 Teaser Pipeline
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6, margin: 0 }}>
            Create Coming Soon teasers before release. Set development milestone progress (0%–100%) and launch live with a single click when your APK build is ready.
          </p>
        </div>
      </div>

      {/* ── 3. Publishing Methods: Option A vs Option B ────────────────────── */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '3px 10px', borderRadius: '14px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', marginBottom: '0.5rem' }}>
            <Package size={13} color="#a5b4fc" />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#a5b4fc', textTransform: 'uppercase' }}>
              Publishing Methods
            </span>
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', margin: 0, letterSpacing: '-0.01em' }}>
            Two Ways to Upload & Publish on CStore
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: '0.4rem 0 0' }}>
            Choose the method that fits your workflow best. Both methods support large files up to 500MB with chunked upload.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
          
          {/* Method 1: Local File */}
          <div className="glass" style={{ padding: '1.75rem', borderRadius: '20px', border: '1px solid rgba(56, 189, 248, 0.25)', background: 'linear-gradient(145deg, rgba(56, 189, 248, 0.03) 0%, rgba(15, 23, 42, 0.8) 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(56, 189, 248, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38bdf8' }}>
                <Upload size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', margin: 0 }}>
                  Option A: Local APK File
                </h3>
                <span style={{ fontSize: '0.78rem', color: '#38bdf8', fontWeight: 600 }}>
                  Fast, Direct & Offline-Ready
                </span>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, margin: '0 0 1.25rem' }}>
              Select or drag-and-drop any <code>.apk</code> build file directly from your computer or Android device.
            </p>

            <div style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span><strong>Instant Metadata Parsing:</strong> CStore extracts your app icon, package name, and version directly from the APK file.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span><strong>Parallel Chunk Upload:</strong> Large APKs (up to 500MB) upload smoothly in parallel chunks with live percentage progress.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span><strong>Zero Configuration:</strong> No tokens, API keys, or accounts needed — just pick your file and hit Publish.</span>
              </div>
            </div>
          </div>

          {/* Method 2: GitHub Release */}
          <div className="glass" style={{ padding: '1.75rem', borderRadius: '20px', border: '1px solid rgba(168, 85, 247, 0.25)', background: 'linear-gradient(145deg, rgba(168, 85, 247, 0.03) 0%, rgba(15, 23, 42, 0.8) 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c084fc' }}>
                <GitBranch size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', margin: 0 }}>
                  Option B: GitHub Release Import
                </h3>
                <span style={{ fontSize: '0.78rem', color: '#c084fc', fontWeight: 600 }}>
                  Public & Private Repositories
                </span>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, margin: '0 0 1.25rem' }}>
              Import existing releases directly from GitHub. CStore streams the APK asset straight into Supabase Storage.
            </p>

            <div style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="#c084fc" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span><strong>Public Repos:</strong> Enter <code>owner/repo</code> and click "Fetch Release" — CStore finds the latest APK asset immediately.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="#c084fc" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span><strong>Private Repos:</strong> Connect your personal access token once. It saves in your browser and unlocks private release streaming.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="#c084fc" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span><strong>Direct Stream:</strong> You don't need to manually download to your computer first — CStore streams it directly into the store.</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── 4. Coming Soon Teasers & App Updates Guide ─────────────────────── */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
          
          {/* Teaser Guide */}
          <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <Rocket size={20} color="#f59e0b" />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'white', margin: 0 }}>
                Coming Soon Teaser Deck
              </h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
              Build community anticipation before releasing your app. Your teaser appears on the Explore Deck with live milestone progress.
            </p>
            <div style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.6 }}>
              <div>1. Click <strong>"+ Create Coming Soon Teaser"</strong> on your dashboard.</div>
              <div>2. Set your app name, icon, target version, and progress (e.g. 75%).</div>
              <div>3. Click <strong>"Edit"</strong> anytime on your card to adjust milestone progress.</div>
              <div>4. When your build is ready, click <strong>"Launch / Upload APK"</strong> to go live instantly!</div>
            </div>
          </div>

          {/* Update Guide */}
          <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <History size={20} color="#10b981" />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'white', margin: 0 }}>
                Updates & Automatic Version History
              </h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
              Updating an existing application is effortless. CStore keeps your release history safe and organized.
            </p>
            <div style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.6 }}>
              <div>1. Go to your dashboard and click <strong>"Update App"</strong> on your live application.</div>
              <div>2. Provide the newer version number and select your new APK build.</div>
              <div>3. Click <strong>"Update & Record"</strong> — CStore updates the live listing immediately.</div>
              <div>4. Previous builds are automatically archived in the public <strong>Version History</strong> dialog.</div>
            </div>
          </div>

        </div>
      </section>

      {/* ── 5. Frequently Asked Questions ─────────────────────────────────── */}
      <section>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
            <HelpCircle size={20} color="#818cf8" /> Frequently Asked Questions
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1rem' }}>
          
          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: What is the maximum APK upload size?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              CStore supports APK builds up to <strong>500MB</strong>. Files larger than 9MB are automatically split into parallel chunks and uploaded directly to Supabase Storage.
            </p>
          </div>

          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: Are private GitHub repositories supported?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              Yes! You can connect your GitHub Personal Access Token (with read-only release permissions). CStore saves it securely in your local browser and accesses private releases directly.
            </p>
          </div>

          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: Can users download older versions of my app?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              Yes. Whenever you publish an update, CStore archives the previous APK version into the Version History modal so users can access and install older builds if needed.
            </p>
          </div>

          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: Do I need any special build tools to upload?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              No. You can build your APK using Android Studio, Gradle, Flutter, React Native, or any framework, and upload it directly or import it from GitHub.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Docs;
