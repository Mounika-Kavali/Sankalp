import {
  Dot1, Dot2, Dot3, Dot4, DotsContainer, LoaderOverlay
} from "./loader.styles";

function Loader() {
  return (
    <LoaderOverlay>
      <DotsContainer>
        <Dot1 />
        <Dot2 />
        <Dot3 />
        <Dot4 />
      </DotsContainer>
    </LoaderOverlay>
  );
}

export default Loader;
