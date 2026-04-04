import {
  Box,
  Stack,
  Typography,
  Divider
} from "@mui/material";
import { useSelector } from "react-redux";
import { basicProfileStyles } from "../profile.styles";
import {
  designationIcon, emailIcon, locationIcon, mobileIcon
} from "@/components/icons/profilePageIcons";
import { RootState } from "@/store";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import useResponsiveDimensions from "@/hooks/useResponsiveDimensions";
import BasicDetailsFields from "./BasicDetailFields";

export default function BasicProfile() {
  const empDetails = useSelector((state: RootState) => state?.employeeDetails?.data);

  const initialsFontSize = useResponsiveFontSizes("65px");
  const infoLabelFontSize = useResponsiveFontSizes("10px");
  const imageDimensions = useResponsiveDimensions({ xlHeight: "150px", xlWidth: "150px" });
  const mainContainerHeight = useResponsiveDimensions({ xlHeight: "180px" });

  const profileFields: { label: string; value: string | null | undefined }[] = [
    { label: 'BUSINESS UNIT', value: empDetails?.workLocationName },
    { label: 'DEPARTMENT', value: empDetails?.department },
    { label: 'DESIGNATION', value: empDetails?.designation },
    { label: 'GRADE', value: empDetails?.gradeName },
    { label: 'REPORTING MANAGER', value: empDetails?.manager }
  ];

  const basicDetailsFields = [
    { label: "Designation", IconComponent: designationIcon, fieldValue: empDetails?.designation },
    { label: "Email", IconComponent: emailIcon, fieldValue: empDetails?.email },
    { label: "Contact No", IconComponent: mobileIcon, fieldValue: empDetails?.contactNo },
    { label: "Work Location", IconComponent: locationIcon, fieldValue: empDetails?.workLocationName }
  ];

  const getInitials = (name: string | null | undefined): string => {
    if (!name) return 'N/A';

    const nameParts = name.trim().split(' ').filter((part) => part.length > 0);

    if (nameParts.length === 0) return 'N/A';
    if (nameParts.length === 1) return nameParts[0].charAt(0).toUpperCase();

    // Get first letter of first name and first letter of last name
    const firstInitial = nameParts[0].charAt(0).toUpperCase();
    const lastInitial = nameParts[nameParts.length - 1].charAt(0).toUpperCase();

    return `${firstInitial}${lastInitial}`;
  };

  return (
    <Box sx={basicProfileStyles.mainContainer(mainContainerHeight)}>
      <Box sx={basicProfileStyles.imageContainer(imageDimensions)}>
        <Typography
          variant="h1"
          align="center"
          sx={basicProfileStyles.initialsTypography(initialsFontSize)}
        >
          {getInitials(empDetails?.displayName)}
        </Typography>
      </Box>

      <Stack spacing={1} sx={basicProfileStyles.detailsStack}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="h6" sx={basicProfileStyles.nameTypography}>
            {`${empDetails?.firstName || ''} ${empDetails?.lastName || ''}`}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={4} alignItems="center">
          {basicDetailsFields.map(({ label, IconComponent, fieldValue }) => (
            <BasicDetailsFields
              key={label}
              labelName={label}
              IconComponent={IconComponent}
              fieldValue={fieldValue}
            />
          ))}
        </Stack>

        <Divider sx={basicProfileStyles.divider} />

        <Stack direction="row" spacing={4}>
          {profileFields.map(({ label, value }) => (
            <Stack key={label} direction="column" spacing={0.5}>
              <Typography variant="caption" color="textPrimary" sx={basicProfileStyles.infoLabel(infoLabelFontSize)}>
                {label}
              </Typography>
              <Typography variant="caption" sx={basicProfileStyles.infoValue}>
                {value || '-'}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
