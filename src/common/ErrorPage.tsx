import { Button } from '@mui/material';
import { ErrorPageContainer, goBackButtonSx } from '../styles/common/errorPage.styles';

function ErrorPage() {
  const handleGoBack = () => {
    window.location.href = '/dashboard';
  };

  return (
    <ErrorPageContainer sx={{ margin: 0 }}>
      <Button
        variant="text"
        color="primary"
        sx={goBackButtonSx}
        onClick={handleGoBack}
      >
        Go Back Home
      </Button>
    </ErrorPageContainer>
  );
}

export default ErrorPage;
