import Icon from "@/components/icons/Icon";
import { INavSection } from "@/interfaces/menuInterface";
import paths from "@/paths";

const getSideNavSections = (): INavSection[] => [
  {
    items: [
      {
        id: 1,
        title: "Home",
        path: paths.dashboard.path,
        icon: <Icon name="home" fontSize="small" />
      },
      {
        id: 2,
        title: "Goals",
        path: paths.goal.path,
        icon: <Icon name="assessmentIcon" fontSize="small" />
      },
      {
        id: 3,
        title: "My Team",
        path: paths.employeeDetails.path,
        icon: <Icon name="employees" fontSize="small" />
      },
      {
        id: 4,
        title: "Overview",
        path: paths.performanceOverview.path,
        icon: <Icon name="performance" fontSize="small" />
      },
      {
        id: 5,
        title: "Me",
        path: paths.me.path,
        icon: <Icon name="person" fontSize="small" />
      },
      {
        id: 6,
        title: "Reports",
        path: paths.reports.path,
        icon: <Icon name="barChartIcon" fontSize="small" />
      },
      {
        id: 7,
        title: "Reviews",
        path: paths.sharedReviews.path,
        icon: <Icon name="reviewsIcon" fontSize="small" />
      },
      {
        id: 8,
        title: "Tickets",
        path: paths.tickets.path,
        icon: <Icon name="tickets" fontSize="small" />,
        external: true // To open in a new tab
      }
    ],
    id: 0
  }
];

export default getSideNavSections;
