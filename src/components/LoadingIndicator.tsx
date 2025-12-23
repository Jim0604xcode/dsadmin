import React from 'react';
import { styled } from '@mui/material/styles';

const LoadingOverlay = styled('div')({
  display: 'flex',
  position: 'absolute',
  width: '100%',
  height: '100%',
  top: '0px',
  left: '0px',
  right: '0px',
  bottom: '0px',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(0,0,0,0.5)',
  zIndex: 999,
});

const Spinner = styled('div')({
  width: '40px', 
  height: '40px',
  border: '4px solid #fff',
  borderTop: '4px solid transparent',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  '@keyframes spin': {
    '0%': { transform: 'rotate(0deg)' },
    '100%': { transform: 'rotate(360deg)' },
  },
});

export const LoadingIndicator: React.FC = () => {
  return (
    <LoadingOverlay>
      <Spinner />
    </LoadingOverlay>
  );
};