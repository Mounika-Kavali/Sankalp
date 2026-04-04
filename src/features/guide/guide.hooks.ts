import { useState, useEffect } from 'react';
import { GuideStage, fetchGuideVideos } from '@/services/guideService';

const useGuideStage = (stageNumber?: number) => {
  const [stageData, setStageData] = useState<GuideStage | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!stageNumber) return;

    const loadStageData = async () => {
      try {
        setLoading(true);
        setError(null);
        const stages = await fetchGuideVideos();
        const stage = stages.find((s) => s.stage === stageNumber);
        setStageData(stage || null);
      } catch (err) {
        setError('Failed to load stage data');
      } finally {
        setLoading(false);
      }
    };

    loadStageData();
  }, [stageNumber]);

  return {
    stageData,
    loading,
    error
  };
};

export default useGuideStage;
