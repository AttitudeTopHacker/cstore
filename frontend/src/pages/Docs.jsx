import React, { useState } from 'react';
import { 
  BookOpen, Sparkles, Terminal, Code2, ShieldCheck, Upload, 
  ArrowRight, CheckCircle2, Copy, Rocket, Key, Layers, 
  RefreshCw, FileText, Check, HelpCircle, GitBranch, ExternalLink,
  Cpu, HardDrive, Smartphone, Zap
} from 'lucide-react';

const Docs = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const githubWorkflowYaml = `name: Build & Release Android APK

on:
  push:
    tags:
      - 'v*'
  workflow_dispatch:

jobs:
  build-and-release:
    runs-on: ubuntu-latest
    permissions:
      contents: write

    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Setup Java 17
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'

      - name: Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Make Gradle Wrapper Executable
        run: chmod +x ./gradlew

      - name: Build Android Release APK
        run: ./gradlew assembleRelease

      - name: Create GitHub Release with APK
        uses: softprops/action-gh-release@v2
        with:
          files: app/build/outputs/apk/release/*.apk
          name: Release \${{ github.ref_name }}
          draft: false
          prerelease: false
`;

  return (
    <div className="docs-page fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* ── 1. Hero Header ──────────────────────────────────────────────────── */}
      <div style={{ textAlign: 'center', margin: '1rem 0 2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '4px 14px', borderRadius: '20px', background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.25)', marginBottom: '0.85rem' }}>
          <BookOpen size={14} color="#a5b4fc" />
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#a5b4fc', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Official Developer Documentation
          </span>
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.85rem)', fontWeight: 800, color: 'white', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          CStore Architecture & Deployment Guide
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '720px', margin: '0.75rem auto 0', lineHeight: 1.65 }}>
          Everything you need to build, preview with Coming Soon teasers, connect GitHub CI/CD, and stream 500MB chunked Android builds directly into Supabase Storage.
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
            100% direct client-to-storage pipeline. APKs upload and stream straight through Supabase Object Storage, eliminating bottleneck intermediary proxy servers and reducing latency.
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
            Large APKs up to 500MB are sliced into 9MB-10MB binary chunks and uploaded in parallel streams. Downloads reassemble chunks seamlessly in-memory via HTML5 Blob streams.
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
            Create Coming Soon teasers before release with live progress tracking (0-100%). When your build is ready, launching automatically transfers teaser icon and description to the live app.
          </p>
        </div>
      </div>

      {/* ── 3. Step-by-Step Deployment Guide ─────────────────────────────────── */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '3px 10px', borderRadius: '14px', background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', marginBottom: '0.5rem' }}>
            <Terminal size={13} color="#fbbf24" />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fbbf24', textTransform: 'uppercase' }}>
              Deployment Pipeline
            </span>
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', margin: 0, letterSpacing: '-0.01em' }}>
            How to Publish Applications & Updates to CStore
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: '0.4rem 0 0' }}>
            Publish your Android apps using automated GitHub Releases or direct manual upload in 3 straightforward steps.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Step 1 */}
          <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '0.9rem', flexShrink: 0 }}>
                1
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'white', margin: 0 }}>
                Create Coming Soon Teaser on Your Dashboard
              </h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
              Navigate to your <strong style={{ color: 'white' }}>Developer Dashboard (/dashboard)</strong> and click <strong style={{ color: '#a5b4fc' }}>"+ Create Coming Soon Teaser"</strong>.
            </p>
            <div style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '1rem 1.25rem', borderRadius: '14px', border: '1px solid rgba(255, 255, 255, 0.06)', fontSize: '0.86rem', color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div>• <strong>App Name:</strong> The official name of your application.</div>
              <div>• <strong>App Icon:</strong> Upload your logo (PNG/JPG). This icon is preserved for your live store card.</div>
              <div>• <strong>Development Milestone:</strong> Set your initial progress (e.g. 50% or 75%). You can update it anytime from your dashboard card.</div>
              <div>• <strong>Target Version:</strong> e.g. <code>v1.0.0-beta</code>.</div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(99, 102, 241, 0.3)', background: 'linear-gradient(145deg, rgba(99, 102, 241, 0.04) 0%, rgba(15, 23, 42, 0.8) 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '0.9rem', flexShrink: 0 }}>
                  2
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'white', margin: 0 }}>
                    Add GitHub Actions Release Workflow
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Save in your Android repository at <code>.github/workflows/release-apk.yml</code>
                  </span>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(githubWorkflowYaml, 2)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '9px',
                  background: copiedIndex === 2 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                  border: copiedIndex === 2 ? '1px solid #10b981' : '1px solid rgba(255, 255, 255, 0.15)',
                  color: copiedIndex === 2 ? '#10b981' : 'white',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  transition: 'all 0.2s'
                }}
              >
                {copiedIndex === 2 ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                <span>{copiedIndex === 2 ? 'Copied YAML!' : 'Copy Workflow YAML'}</span>
              </button>
            </div>

            <div style={{ position: 'relative', background: '#070d1e', borderRadius: '14px', padding: '1.25rem', border: '1px solid rgba(255, 255, 255, 0.08)', overflowX: 'auto' }}>
              <pre style={{ margin: 0, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', fontSize: '0.82rem', color: '#93c5fd', lineHeight: 1.6 }}>
                {githubWorkflowYaml}
              </pre>
            </div>
            
            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', margin: '0.85rem 0 0', lineHeight: 1.5 }}>
              💡 Whenever you push a git tag (e.g. <code>git tag v1.0.0 && git push origin v1.0.0</code>), GitHub Actions automatically compiles your release APK and publishes it to your GitHub Releases.
            </p>
          </div>

          {/* Step 3 */}
          <div className="glass" style={{ padding: '1.6rem', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '0.9rem', flexShrink: 0 }}>
                3
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'white', margin: 0 }}>
                1-Click Launch & Stream Live on CStore
              </h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
              When your build finishes, open your CStore Dashboard and click <strong style={{ color: '#34d399' }}>"Launch / Upload APK"</strong> on your teaser card:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              <div style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#a5b4fc', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                  <GitBranch size={16} /> Option B: GitHub Release (Fastest)
                </div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Enter your repository (e.g. <code>AttitudeTopHacker/cstore</code>) and click <strong>Fetch Release</strong>. CStore detects your APK asset and streams it directly into Supabase Storage with real-time chunk progress!
                </div>
              </div>
              <div style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                  <Upload size={16} /> Option A: Local APK File
                </div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Select or drag-and-drop any <code>.apk</code> file from your machine (up to 500MB). CStore auto-extracts version and icon metadata and chunk-uploads directly.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── 4. Private & Public Repository Integration ─────────────────────── */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div className="glass" style={{ padding: '1.75rem', borderRadius: '22px', border: '1px solid rgba(16, 185, 129, 0.25)', background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.04) 0%, rgba(15, 23, 42, 0.75) 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399' }}>
              <Key size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white', margin: 0 }}>
                GitHub Account & Private Repository Access
              </h3>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Access public and private releases seamlessly with one-time browser connection
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
            <div style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <h4 style={{ color: '#34d399', fontSize: '0.92rem', fontWeight: 700, margin: '0 0 0.35rem' }}>
                ✓ Public Repositories
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
                No authentication required! Simply enter <code>owner/repo</code> and CStore will immediately discover the latest published release and APK asset.
              </p>
            </div>

            <div style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <h4 style={{ color: '#a5b4fc', fontSize: '0.92rem', fontWeight: 700, margin: '0 0 0.35rem' }}>
                🔒 Private Repositories
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', lineHeight: 1.5, margin: '0 0 0.65rem' }}>
                Connect a GitHub Personal Access Token once. CStore stores it securely in your browser's <code>localStorage</code> and uses it to stream private release binaries.
              </p>
              <a
                href="https://github.com/settings/tokens/new?description=CStore+Deployment&scopes=repo"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78rem',
                  color: '#c7d2fe',
                  fontWeight: 700,
                  textDecoration: 'none',
                  background: 'rgba(99, 102, 241, 0.15)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid rgba(99, 102, 241, 0.3)'
                }}
              >
                <span>Generate GitHub Token (1-Click)</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Frequently Asked Questions ─────────────────────────────────── */}
      <section>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
            <HelpCircle size={20} color="#818cf8" /> Frequently Asked Developer Questions
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1rem' }}>
          
          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: What happens when I publish an app update?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              The live listing updates to your newer APK version immediately, and the previous release is automatically archived into the public <strong>Version History</strong> modal with download access for users.
            </p>
          </div>

          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: What is the maximum APK size allowed?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              CStore supports APK builds up to <strong>500MB</strong>. Files exceeding 9MB are split into parallel binary chunks and uploaded directly to Supabase Storage.
            </p>
          </div>

          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: Can I edit development progress on my teaser?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              Yes! On your dashboard teaser card, click <strong>"Edit"</strong> to adjust the pipeline percentage (0-100%), update release target date, or change features. The Explore deck updates in real-time.
            </p>
          </div>

          <div className="glass" style={{ padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <h4 style={{ color: 'white', margin: '0 0 0.45rem', fontSize: '0.96rem', fontWeight: 700 }}>
              Q: Is my GitHub Personal Access Token safe?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55, margin: 0 }}>
              Yes. Your token is stored purely on your local browser in <code>localStorage</code> and only sent directly to <code>api.github.com</code> to fetch release metadata. It is never logged or stored in any database.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Docs;
