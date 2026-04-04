// TopNav icons
import SettingsIcon from "@mui/icons-material/SettingsOutlined";
import NotificationsIcon from "@mui/icons-material/NotificationsOutlined";
import AccountCircleIcon from "@mui/icons-material/AccountCircleOutlined";

// SideNav icons
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

// Dashboard-tabs icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import ApartmentIcon from '@mui/icons-material/Apartment';
import DeviceHubIcon from "@mui/icons-material/DeviceHub";
import GroupsIcon from '@mui/icons-material/Groups';
import SchemaIcon from "@mui/icons-material/Schema";
import TodayIcon from "@mui/icons-material/Today";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import EventNoteIcon from "@mui/icons-material/EventNote";
import SummarizeIcon from '@mui/icons-material/Summarize';
import AutoAwesomeMosaicIcon from '@mui/icons-material/AutoAwesomeMosaic';

// Arrow icons
import KeyboardBackspaceOutlinedIcon from '@mui/icons-material/KeyboardBackspaceOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

// General icons
import CloseIcon from "@mui/icons-material/Close";
import FilterListIcon from "@mui/icons-material/FilterList";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import LocationOnIcon from "@mui/icons-material/LocationOn";
import UploadIcon from "@mui/icons-material/FileUploadOutlined";
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import DownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import DownloadForOfflineIcon from "@mui/icons-material/DownloadForOffline";

// Comment icons
import AttachFileIcon from "@mui/icons-material/AttachFile";
import SendIcon from "@mui/icons-material/Send";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";
import FormatColorTextIcon from "@mui/icons-material/FormatColorText";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import LinkIcon from "@mui/icons-material/Link";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import CodeIcon from "@mui/icons-material/Code";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SortIcon from "@mui/icons-material/Sort";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import AssessmentIcon from '@mui/icons-material/Assessment';
import ListIcon from '@mui/icons-material/List';
import PeopleIcon from '@mui/icons-material/People';
import { Lock } from "@mui/icons-material";
import BarChartIcon from '@mui/icons-material/BarChart';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import RateReviewIcon from '@mui/icons-material/RateReview';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

import LogoutIcon,
{
  ChangePasswordSvg,
  ViewProfileSvg, SearchSvg, EmojiAddIcon,
  SuccessSvg, MainDachIcon, TargetSvg,
  RedirectSvg
} from "./svgIcons";

const iconsList = {
  upload: UploadIcon,
  uploadFile: UploadFileOutlinedIcon,
  download: DownloadIcon,
  settings: SettingsIcon,
  notifications: NotificationsIcon,
  account: AccountCircleIcon,
  home: HomeIcon,
  person: PersonIcon,
  role: DashboardIcon,
  workLocation: ApartmentIcon,
  department: DeviceHubIcon,
  employees: GroupsIcon,
  performance: AutoAwesomeMosaicIcon,
  bussinessUnit: SchemaIcon,
  skills: TrendingUpIcon,
  leaves: TodayIcon,
  holidays: EventNoteIcon,
  cross: CloseIcon,
  tickets: ConfirmationNumberIcon,
  backArrowIcon: KeyboardBackspaceOutlinedIcon,
  searchIcon: SearchSvg,
  sortIcon: FilterListIcon,
  filterIcon: FilterAltIcon,
  lightModeIcon: LightModeIcon,
  darkModeIcon: DarkModeIcon,
  addIcon: AddIcon,
  editIcon: EditIcon,
  deleteIcon: DeleteIcon,
  highPriorityIcon: PriorityHighIcon,
  locationOnIcon: LocationOnIcon,
  attachFileIcon: AttachFileIcon,
  formatBoldIcon: FormatBoldIcon,
  formatItalicIcon: FormatItalicIcon,
  sendIcon: SendIcon,
  formatUnderlinedIcon: FormatUnderlinedIcon,
  formatColorTextIcon: FormatColorTextIcon,
  formatListBulletedIcon: FormatListBulletedIcon,
  linkIcon: LinkIcon,
  insertEmoticonIcon: InsertEmoticonIcon,
  codeIcon: CodeIcon,
  moreVertIcon: MoreVertIcon,
  sortIconArrow: SortIcon,
  swapVertIcon: SwapVertIcon,
  downloadForOfflineIcon: DownloadForOfflineIcon,
  downArrow: KeyboardArrowDownIcon,
  logoutIcon: LogoutIcon,
  changePasswordIcon: ChangePasswordSvg,
  viewProfileIcon: ViewProfileSvg,
  emojiAddIcon: EmojiAddIcon,
  successIcon: SuccessSvg,
  MainDachIcon,
  assessmentIcon: AssessmentIcon,
  listIcon: ListIcon,
  summaryIcon: SummarizeIcon,
  peopleIcon: PeopleIcon,
  lockIcon: Lock,
  barChartIcon: BarChartIcon,
  infoIcon: InfoOutlinedIcon,
  targetIcon: TargetSvg,
  reviewsIcon: RateReviewIcon,
  redirectIcon: RedirectSvg,
  expandMoreIcon: ExpandMoreIcon,
  expandLessIcon: ExpandLessIcon,
  questionMarkIcon: HelpOutlineIcon
};

export default iconsList;

export type IconName = keyof typeof iconsList;
