import { Box } from '@mui/material';
import { keyframes, styled } from '@mui/system';

const dot1Animation = keyframes`
  0% { transform: scale(0); }
  100% { transform: scale(1); }
`;

const dot2Animation = keyframes`
  0% { transform: translate(0, 0); }
  100% { transform: translate(24px, 0); }
`;

const dot3Animation = keyframes`
  0% { transform: scale(1); }
  100% { transform: scale(0); }
`;

// Overlay for the full-screen loader
export const LoaderOverlay = styled(Box)(() => ({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 9999,
  backdropFilter: 'blur(8px)',
  pointerEvents: 'all'
}));

export const DotsContainer = styled('div')({
  display: 'inline-block',
  position: 'relative',
  width: '80px',
  height: '80px',
  div: {
    position: 'absolute',
    top: '33px',
    width: '13px',
    height: '13px',
    borderRadius: '50%',
    background: '#092455',
    animationTimingFunction: 'cubic-bezier(0, 1, 1, 0)'
  }
});

export const Dot1 = styled('div')({
  left: '8px',
  animation: `${dot1Animation} 0.6s infinite`
});

export const Dot2 = styled('div')({
  left: '8px',
  animation: `${dot2Animation} 0.6s infinite`
});

export const Dot3 = styled('div')({
  left: '32px',
  animation: `${dot2Animation} 0.6s infinite`
});

export const Dot4 = styled('div')({
  left: '56px',
  animation: `${dot3Animation} 0.6s infinite`
});
