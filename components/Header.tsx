'use client';

export default function Header() {
  return (
    <header className="optical-glass-header">
      <div className="gs-header-inner">
        <div className="gs-logo">
          GENESIS <span style={{ color: 'var(--accent)' }}>LAB.</span>
        </div>

        <nav className="gs-nav">
          <a href="#vision">VISION</a>
          <a href="#science">SCIENCE</a>
          <a href="#audit">AUDIT</a>
        </nav>
      </div>
    </header>
  );
}
