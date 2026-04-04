const guideStyles = {
  container: {
    p: 4,
    background: '#d7f7e7ff',
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden'
  },
  title: {
    mb: 2,
    textAlign: 'center',
    color: '#092455',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  },
  subtitle: {
    mb: 6,
    textAlign: 'center',
    color: '#3B6CE3',
    fontSize: '1.2rem'
  },
  flowContainer: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4
  },
  stageCard: (_index: number, isActive: boolean) => ({
    position: 'relative',
    width: 300,
    height: 120,
    background: isActive
      ? 'linear-gradient(45deg, #ff6b6b, #ee5a24)'
      : 'linear-gradient(45deg, #4834d4, #686de0)',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    transform: isActive ? 'scale(1.05)' : 'scale(1)',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    '&:hover': {
      transform: 'scale(1.1) translateY(-10px)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
      background: 'linear-gradient(45deg, #ff9ff3, #f368e0)'
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      top: -2,
      left: -2,
      right: -2,
      bottom: -2,
      background: 'linear-gradient(45deg, #ff006e, #8338ec, #3a86ff)',
      borderRadius: '22px',
      zIndex: -1,
      opacity: isActive ? 1 : 0,
      transition: 'opacity 0.3s ease'
    }
  }),
  stageNumber: {
    position: 'absolute',
    top: -15,
    left: -15,
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: 'linear-gradient(45deg, #feca57, #ff9ff3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    color: '#fff',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    animation: 'pulse 2s infinite'
  },
  stageContent: {
    textAlign: 'center',
    color: '#fff',
    p: 2
  },
  stageTitle: {
    fontWeight: 'bold',
    fontSize: '1.1rem',
    mb: 0.5,
    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
  },
  connector: (index: number) => ({
    width: 4,
    height: 60,
    background: `linear-gradient(180deg, 
      ${index % 3 === 0 ? '#ff6b6b' : index % 3 === 1 ? '#4834d4' : '#feca57'}, 
      ${index % 3 === 0 ? '#ee5a24' : index % 3 === 1 ? '#686de0' : '#ff9ff3'})`,
    borderRadius: '2px',
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 0 10px rgba(255,255,255,0.8)',
      animation: 'glow 1.5s ease-in-out infinite alternate'
    }
  }),
  '@keyframes pulse': {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.1)' },
    '100%': { transform: 'scale(1)' }
  },
  '@keyframes glow': {
    '0%': { boxShadow: '0 0 5px rgba(255,255,255,0.5)' },
    '100%': { boxShadow: '0 0 20px rgba(255,255,255,1)' }
  },
  '@keyframes float': {
    '0%, 100%': { transform: 'translateY(0px)' },
    '50%': { transform: 'translateY(-10px)' }
  }
};

export default guideStyles;
