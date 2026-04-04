import styled from "styled-components";
import welcomeImage from "@/assets/images/welcome-image.jpg";

const MasterDataTabsContainer = styled("div")({
  padding: "15px",
  backgroundImage: `url(${welcomeImage})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  borderRadius: "8px",
  height: "94%",
  backgroundColor: "#fff"
});

function DashboardPage() {
  return (
    <MasterDataTabsContainer />
  );
}

export default DashboardPage;
