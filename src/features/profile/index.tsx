import { useMemo } from 'react';
import { Paper, Grid } from '@mui/material';
import { Box } from '@mui/system';
import { useProfileData } from './profile.hooks';
import BasicProfile from './components/BasicProfile';
import { profileIndexStyles } from './profile.styles';
import DetailsComponent from './components/DetailsComponent';
import { PROFILE_DETAILS_HEADERS } from './profile.constants';
import DynamicSkeleton from '@/common/loaders/SkeletonLoader/DynamicSkeleton';
import { createProfilePageSkeleton } from '@/common/loaders/SkeletonLoader/profilePage';

export default function ProfileIndex() {
  const { isLoading, personalDetails, contactDetails } = useProfileData();
  const profileSkeleton = useMemo(() => createProfilePageSkeleton(), []);

  return (
    <Box sx={profileIndexStyles.mainContainer}>
      {isLoading ? (
        <DynamicSkeleton config={profileSkeleton} />
      ) : (
        <>
          <Paper sx={profileIndexStyles.paperSection}>
            <BasicProfile />
          </Paper>
          <Grid container spacing={2} display="flex">
            <DetailsComponent
              detailsHeader={PROFILE_DETAILS_HEADERS[0]}
              detailsObject={personalDetails}
            />
            <DetailsComponent
              detailsHeader={PROFILE_DETAILS_HEADERS[1]}
              detailsObject={contactDetails}
            />
          </Grid>
        </>
      )}
    </Box>
  );
}
