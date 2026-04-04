import { IOverallRatingsData, ITransformedOverallRatings } from "../../interfaces/pms";

const transformOverallRatingsData = (
  data: IOverallRatingsData[]
): ITransformedOverallRatings[] => {
  const grouped = data.reduce((acc, curr) => {
    const group = acc[curr.reviewPeriodId] || {
      reviewPeriodId: curr.reviewPeriodId,
      quarterName: curr.quarterName,
      employeeName: "",
      reportingManager: "",
      overallEmpRating: null,
      overallReportingManagerRating: null,
      sharedManagers: []
    };

    if (curr.isEmployee) {
      group.employeeName = curr.employeeName;
      group.overallEmpRating = curr.ratings;
    }

    if (curr.isReportingManager) {
      group.reportingManager = curr.employeeName;
      group.overallReportingManagerRating = curr.ratings;
    }

    if (curr.isSharedManager) {
      group.sharedManagers.push({
        name: curr.employeeName,
        rating: curr.ratings
      });
    }

    acc[curr.reviewPeriodId] = group;
    return acc;
  }, {} as Record<string, ITransformedOverallRatings>);

  return Object.values(grouped);
};

export default transformOverallRatingsData;
