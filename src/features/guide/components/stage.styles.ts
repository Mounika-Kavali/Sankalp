const stageStyles = {
  container: {
    p: 4,
    background: '#d7f7e7ff',
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden'
  },
  content: {
    maxWidth: 1200,
    mx: 'auto',
    position: 'relative',
    zIndex: 2
  },
  header: {
    textAlign: 'center',
    mb: 6,
    color: '#092455'
  },
  stageTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#092455',
    mb: 2
  },
  subtitle: {
    fontSize: '1.5rem',
    opacity: 0.9,
    mb: 4
  },
  card: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    p: 4,
    mb: 4,
    border: '1px solid rgba(255,255,255,0.2)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 30px 60px rgba(0,0,0,0.2)'
    }
  },
  sectionTitle: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#fff',
    mb: 3,
    display: 'flex',
    alignItems: 'center',
    gap: 2
  },
  actionItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 2,
    mb: 3,
    p: 2,
    borderRadius: '10px',
    background: 'rgba(255,255,255,0.05)',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(255,255,255,0.1)',
      transform: 'translateX(10px)'
    }
  },
  actionText: {
    color: '#fff',
    fontSize: '1.1rem',
    lineHeight: 1.6
  },
  urlBox: {
    background: 'rgba(0,0,0,0.3)',
    borderRadius: '10px',
    p: 2,
    mt: 2,
    fontFamily: 'monospace',
    color: '#feca57',
    fontSize: '0.9rem',
    border: '1px solid rgba(254,202,87,0.3)'
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: 'linear-gradient(45deg, #ff6b6b, #feca57)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    animation: 'pulse 2s infinite'
  },
  '@keyframes pulse': {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.1)' },
    '100%': { transform: 'scale(1)' }
  },
  '@keyframes typewriter': {
    '0%': { width: '0%' },
    '100%': { width: '100%' }
  },
  typingText: {
    overflow: 'hidden',
    borderRight: '2px solid #feca57',
    whiteSpace: 'nowrap',
    animation: 'typewriter 3s steps(40) 1s forwards, blink 1s infinite'
  },
  '@keyframes blink': {
    '0%, 50%': { borderColor: 'transparent' },
    '51%, 100%': { borderColor: '#feca57' }
  }
};
export default stageStyles;
