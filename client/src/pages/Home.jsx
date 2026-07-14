import { Link } from 'react-router-dom';

const features = [
  {
    icon: '📚',
    title: 'Study Material Hub',
    desc: 'Access premium study guides, PDFs, and notes — all in one place.',
  },
  {
    icon: '📝',
    title: 'Interactive Quizzes',
    desc: 'Test your knowledge with instant feedback and track your scores.',
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    desc: 'Visualize your preparation with real-time analytics and charts.',
  },
  {
    icon: '🔔',
    title: 'Smart Notifications',
    desc: 'Never miss an exam date or new material with real-time alerts.',
  },
  {
    icon: '📅',
    title: 'Exam Calendar',
    desc: 'Stay organized with upcoming exam dates and milestones.',
  },
  {
    icon: '🏆',
    title: 'Personalized Dashboard',
    desc: 'Your dedicated command center for exam preparation.',
  },
];

const stats = [
  { value: '10K+', label: 'Students' },
  { value: '50+', label: 'Study Materials' },
  { value: '500+', label: 'Quizzes' },
  { value: '98%', label: 'Success Rate' },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'UPSC Aspirant',
    text: 'Padthi transformed my preparation. The quizzes and progress tracking kept me focused and confident.',
  },
  {
    name: 'Arjun Mehta',
    role: 'GATE Candidate',
    text: 'The study material hub is a game-changer. Everything I need is organized and accessible.',
  },
  {
    name: 'Sneha Reddy',
    role: 'Banking Exam Prep',
    text: 'Smart notifications and the exam calendar ensure I never miss a deadline. Highly recommended!',
  },
];

const Home = () => {
  return (
    <div style={{ overflow: 'hidden' }}>
      {/* Hero */}
      <section style={{
        position: 'relative',
        padding: '80px 24px 100px',
        background: 'linear-gradient(180deg, #ffffff 0%, #f0f4ff 50%, #f8fafc 100%)',
        overflow: 'hidden',
      }}>
        {/* Background decorative elements */}
        <div style={{ position: 'absolute', top: '10%', left: '-5%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '5%', right: '-3%', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '20%', right: '10%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {/* Floating dots */}
        <div className="hero-pulse" style={{ position: 'absolute', top: '15%', left: '8%', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)', opacity: 0.3 }} />
        <div className="hero-pulse" style={{ position: 'absolute', top: '25%', right: '12%', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--secondary)', opacity: 0.4, animationDelay: '1s' }} />
        <div className="hero-pulse" style={{ position: 'absolute', bottom: '30%', left: '15%', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)', opacity: 0.2, animationDelay: '2s' }} />
        <div className="hero-pulse" style={{ position: 'absolute', top: '40%', left: '3%', width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent-light)', opacity: 0.35, animationDelay: '0.5s' }} />
        <div className="hero-pulse" style={{ position: 'absolute', bottom: '20%', right: '8%', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--secondary-light)', opacity: 0.3, animationDelay: '1.5s' }} />

        {/* Grid pattern overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          pointerEvents: 'none',
        }} />

        <div className="container hero-split" style={{ display: 'flex', alignItems: 'center', gap: '60px', position: 'relative' }}>
          {/* Left: Text Content */}
          <div style={{ flex: '1 1 50%', maxWidth: '560px' }}>
            {/* Trust badge */}
            <div className="hero-float-slow" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: '9999px',
              padding: '8px 20px 8px 12px',
              marginBottom: '32px',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--success), #34d399)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '14px',
              }}>✓</div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Trusted by 10,000+ Students</span>
            </div>

            {/* Headline */}
            <h1 style={{
              fontSize: 'clamp(38px, 5.5vw, 62px)',
              lineHeight: 1.08,
              marginBottom: '28px',
              letterSpacing: '-0.045em',
            }}>
              Ace Your Exams<br />
              <span className="hero-gradient-text">with Confidence</span>
            </h1>

            {/* Subheadline */}
            <p style={{
              fontSize: '17px',
              color: 'var(--text-muted)',
              maxWidth: '480px',
              lineHeight: 1.75,
              fontWeight: '500',
              marginBottom: '40px',
            }}>
              Your ultimate academic partner — organized study materials, interactive quizzes, and real-time progress tracking for government exam success.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <Link to="/signup" className="btn btn-primary btn-lg" style={{
                borderRadius: '9999px',
                padding: '18px 42px',
                fontSize: '16px',
                boxShadow: '0 8px 24px rgba(99,102,241,0.3)',
              }}>
                Get Started Free
                <span style={{ fontSize: '18px', marginLeft: '4px' }}>→</span>
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg" style={{
                borderRadius: '9999px',
                padding: '18px 42px',
                fontSize: '16px',
              }}>
                Login
              </Link>
            </div>

            {/* Mini feature pills */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {['Free Study Notes', 'Instant Quizzes', 'Progress Analytics'].map((pill) => (
                <div key={pill} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: 'var(--text-muted)',
                  background: 'var(--bg-main)',
                  border: '1px solid var(--border-light)',
                  borderRadius: '9999px',
                  padding: '8px 16px',
                }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)' }} />
                  {pill}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Mock Dashboard Preview */}
          <div className="hero-visual hero-float" style={{ flex: '1 1 40%', maxWidth: '480px', position: 'relative' }}>
            {/* Glow behind card */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '120%',
              height: '120%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 60%)',
              pointerEvents: 'none',
            }} />

            {/* Main mock card */}
            <div className="mock-card" style={{ position: 'relative', padding: '0' }}>
              {/* Mock header bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 20px',
                borderBottom: '1px solid #f1f5f9',
                background: '#fafbfc',
              }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                <span style={{ marginLeft: '12px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Padthi Dashboard</span>
              </div>

              {/* Mock body */}
              <div style={{ padding: '24px' }}>
                {/* Welcome row */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Welcome back</div>
                  <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--primary)', fontFamily: 'Outfit' }}>Priya Sharma</div>
                </div>

                {/* Stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                  {[
                    { label: 'Progress', value: '72%', color: 'var(--accent)' },
                    { label: 'Quizzes', value: '24', color: 'var(--success)' },
                    { label: 'Rank', value: '#5', color: 'var(--secondary)' },
                  ].map((s) => (
                    <div key={s.label} style={{
                      background: 'var(--bg-sub)',
                      borderRadius: '12px',
                      padding: '14px',
                      textAlign: 'center',
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: s.color, fontFamily: 'Outfit' }}>{s.value}</div>
                      <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '2px' }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Progress bar mock */}
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>Mathematics</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent)' }}>85%</span>
                  </div>
                  <div className="mock-progress-bar">
                    <div className="mock-progress-fill" style={{ width: '85%' }} />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>General Knowledge</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--success)' }}>62%</span>
                  </div>
                  <div className="mock-progress-bar">
                    <div className="mock-progress-fill" style={{ width: '62%', background: 'linear-gradient(90deg, var(--success), #34d399)' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>Current Affairs</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--secondary)' }}>48%</span>
                  </div>
                  <div className="mock-progress-bar">
                    <div className="mock-progress-fill" style={{ width: '48%', background: 'linear-gradient(90deg, var(--secondary), var(--secondary-light))' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification card */}
            <div className="hero-float-delay" style={{
              position: 'absolute',
              bottom: '-20px',
              left: '-30px',
              background: 'white',
              borderRadius: '14px',
              padding: '14px 18px',
              boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
              border: '1px solid rgba(0,0,0,0.04)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              zIndex: 2,
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, var(--success), #34d399)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
                flexShrink: 0,
              }}>🎯</div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary)' }}>Quiz Completed!</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Score: 9/10</div>
              </div>
            </div>

            {/* Floating achievement card */}
            <div className="hero-float-slow" style={{
              position: 'absolute',
              top: '10px',
              right: '-20px',
              background: 'white',
              borderRadius: '14px',
              padding: '14px 18px',
              boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
              border: '1px solid rgba(0,0,0,0.04)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              zIndex: 2,
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, var(--secondary), var(--secondary-light))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
                flexShrink: 0,
              }}>🏆</div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary)' }}>Streak: 7 Days</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Keep going!</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 24px', background: 'var(--primary)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />
        <div className="container stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', textAlign: 'center', position: 'relative' }}>
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: '36px', fontWeight: '800', color: 'white', letterSpacing: '-0.03em' }}>{s.value}</div>
              <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', fontWeight: '600', marginTop: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '100px 24px', background: 'var(--bg-sub)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '40px', marginBottom: '12px' }}>Everything You Need</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '17px', maxWidth: '520px', margin: '0 auto 60px', fontWeight: '500' }}>
            A complete toolkit designed to maximize your preparation efficiency.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', textAlign: 'left' }}>
            {features.map((f) => (
              <div key={f.title} className="card" style={{ padding: '36px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{
                  fontSize: '32px',
                  width: '60px',
                  height: '60px',
                  minWidth: '60px',
                  background: 'var(--bg-sub)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>{f.icon}</div>
                <div>
                  <h3 style={{ fontSize: '18px', marginBottom: '8px', background: 'none', WebkitTextFillColor: 'var(--primary)' }}>{f.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 24px', background: 'var(--bg-main)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '40px', marginBottom: '12px' }}>Loved by Students</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '17px', maxWidth: '480px', margin: '0 auto 60px', fontWeight: '500' }}>
            Hear from students who have transformed their preparation with Padthi.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', textAlign: 'left' }}>
            {testimonials.map((t) => (
              <div key={t.name} className="card" style={{ padding: '36px' }}>
                <p style={{ fontSize: '15px', color: 'var(--text-main)', lineHeight: 1.7, marginBottom: '24px', fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: '700', fontSize: '16px',
                  }}>{t.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '15px', color: 'var(--primary)' }}>{t.name}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '100px 24px',
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
          <h2 style={{ fontSize: '40px', color: 'white', marginBottom: '20px', WebkitTextFillColor: 'white' }}>
            Ready to Start?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', marginBottom: '40px', fontWeight: '500' }}>
            Join thousands of students already preparing smarter with Padthi.
          </p>
          <Link to="/signup" className="btn btn-secondary btn-lg" style={{ borderRadius: '9999px', padding: '18px 48px', fontSize: '16px' }}>
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
