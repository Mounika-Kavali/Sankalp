import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import paths from '@/paths';
import guideStyles from '../guide.styles';

const APPRAISAL_STAGES = [
  { id: 1, title: 'Employee Self-Assessment & Goal Setting', description: 'Employee sets goals and performs self-assessment' },
  { id: 2, title: 'Manager Review', description: 'Manager reviews and provides feedback on goals' },
  { id: 3, title: 'Employee Review of Manager\'s Feedback', description: 'Employee reviews manager feedback and responds' },
  { id: 4, title: 'Employee Accept Goals', description: 'Employee accepts finalized goals for the period' },
  { id: 5, title: 'Employee Self-Rating', description: 'Employee rates their own performance' },
  { id: 6, title: 'Manager Rating', description: 'Manager provides performance ratings' },
  { id: 7, title: 'Assessment In Progress', description: 'Ongoing assessment and monitoring phase' },
  { id: 8, title: 'Manager Employee Discussion', description: 'Face-to-face discussion between manager and employee' },
  { id: 9, title: 'Appraisal Acceptance', description: 'Final acceptance and completion of appraisal' }
];

export default function FlowChart() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const navigate = useNavigate();

  const renderStage = (stage: typeof APPRAISAL_STAGES[0], index: number) => (
    <Box
      key={stage.id}
      sx={{
        ...guideStyles.stageCard(index, activeStage === stage.id),
        cursor: stage.id <= 6 ? 'pointer' : 'default'
      }}
      onMouseEnter={() => setActiveStage(stage.id)}
      onMouseLeave={() => setActiveStage(null)}
      onClick={() => stage.id <= 6 && navigate(paths.guide.stage.getPath(`stage${stage.id}`))}
    >
      <Box sx={guideStyles.stageNumber}>
        {stage.id}
      </Box>
      <Box sx={guideStyles.stageContent}>
        <Typography sx={guideStyles.stageTitle}>
          {stage.title}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.9 }}>
          {stage.description}
        </Typography>
      </Box>
    </Box>
  );

  const renderHorizontalConnector = () => (
    <Box sx={{
      width: 80,
      height: 4,
      background: 'linear-gradient(90deg, #ff6b6b, #4834d4)',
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
        boxShadow: '0 0 10px rgba(255,255,255,0.8)'
      }
    }}
    />
  );

  const renderVerticalConnector = () => (
    <Box sx={{
      width: 4,
      height: 80,
      background: 'linear-gradient(180deg, #ff6b6b, #4834d4)',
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
        boxShadow: '0 0 10px rgba(255,255,255,0.8)'
      }
    }}
    />
  );

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 1,
      p: 4,
      width: '100%'
    }}
    >
      {/* Row 1: Stages 1-2-3 (Left to Right) */}
      <Box sx={{
        display: 'flex', alignItems: 'center', gap: 2, width: '100%', justifyContent: 'center'
      }}
      >
        {renderStage(APPRAISAL_STAGES[0], 0)}
        {renderHorizontalConnector()}
        {renderStage(APPRAISAL_STAGES[1], 1)}
        {renderHorizontalConnector()}
        {renderStage(APPRAISAL_STAGES[2], 2)}
      </Box>

      {/* Vertical connector from 3 to 4 */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        width: '100%',
        pr: 15
      }}
      >
        {renderVerticalConnector()}
      </Box>

      {/* Row 2: Stages 6-5-4 (Right to Left) */}
      <Box sx={{
        display: 'flex', alignItems: 'center', gap: 2, width: '100%', justifyContent: 'center'
      }}
      >
        {renderStage(APPRAISAL_STAGES[5], 5)}
        {renderHorizontalConnector()}
        {renderStage(APPRAISAL_STAGES[4], 4)}
        {renderHorizontalConnector()}
        {renderStage(APPRAISAL_STAGES[3], 3)}
      </Box>

      {/* Vertical connector from 6 to 7 */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'flex-start',
        width: '100%',
        pl: 15
      }}
      >
        {renderVerticalConnector()}
      </Box>

      {/* Row 3: Stages 7-8-9 (Left to Right) */}
      <Box sx={{
        display: 'flex', alignItems: 'center', gap: 2, width: '100%', justifyContent: 'center'
      }}
      >
        {renderStage(APPRAISAL_STAGES[6], 6)}
        {renderHorizontalConnector()}
        {renderStage(APPRAISAL_STAGES[7], 7)}
        {renderHorizontalConnector()}
        {renderStage(APPRAISAL_STAGES[8], 8)}
      </Box>
    </Box>
  );
}
