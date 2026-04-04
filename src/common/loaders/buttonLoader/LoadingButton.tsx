import { Button, CircularProgress, ButtonProps } from '@mui/material';

interface LoadingButtonProps extends ButtonProps {
  loading?: boolean;
}

function LoadingButton({
  loading = false,
  disabled,
  children,
  sx,
  ...rest
}: Readonly<LoadingButtonProps>) {
  return (
    <Button
      disabled={loading || disabled}
      sx={{
        ...(loading && {
          '& .MuiButton-startIcon, & .MuiButton-endIcon, & .MuiButton-label': {
            visibility: 'hidden'
          }
        }),
        ...sx
      }}
      {...rest}
    >
      {loading && (
        <CircularProgress
          size={24}
          sx={{
            color: 'primary.contrastText',
            position: 'absolute',
            top: '50%',
            left: '50%',
            marginTop: '-12px',
            marginLeft: '-12px'
          }}
        />
      )}
      <span className="MuiButton-label">{children}</span>
    </Button>
  );
}

export default LoadingButton;
