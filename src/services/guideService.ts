import { fetchItems } from '@/controllers/ApiController';
import { guideVideosAPI } from '@/constants/APIs';
import createLogger from '@/utils/logger';

const logger = createLogger('GUIDE_SERVICE');

export interface GuideVideo {
  fileName: string;
  filePath: string;
  videoUrl: string;
}

export interface GuideStage {
  stage: number;
  name: string;
  description: string;
  videos: GuideVideo[];
}

export const fetchGuideVideos = async (): Promise<GuideStage[]> => {
  try {
    const response: GuideStage[] = await fetchItems(guideVideosAPI);
    return response || [];
  } catch (error) {
    logger.error('Error fetching guide videos:', error);
    return [];
  }
};

export const getVideosByStage = (stages: GuideStage[], stageNumber: number): GuideVideo[] => {
  const stage = stages.find((s) => s.stage === stageNumber);
  return stage?.videos || [];
};
