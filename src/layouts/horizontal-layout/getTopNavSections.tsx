import paths from "@/paths";
import Icon from "@/components/icons/Icon";
import { INavSection } from "@/interfaces/menuInterface";

const getTopNavSections = (): INavSection[] => [
  {
    items: [
      {
        id: 1,
        title: "Notifications",
        path: paths.notifications.path,
        icon: <Icon name="notifications" fontSize="small" />
      }
    ],
    id: 0
  }
];

export default getTopNavSections;
