import { INavSection } from "@/interfaces/menuInterface";
import TopNav from "./TopNav";

function HorizontalLayout(props: Readonly<{ sections: INavSection[]; isExpanded:boolean;}>) {
  const { sections } = props;

  return (
    <TopNav sections={sections} />
  );
}

export default HorizontalLayout;
