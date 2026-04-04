import DOMPurify from "dompurify";
import { useEffect, useRef } from "react";
import {
  DisplayContainer,
  StyledLabel,
  Wrapper
} from "../styles/common/richTextDisplay.styles";

interface RichTextDisplayProps {
  content: string;
  label?: string;
  mandatory?: boolean;
}

function RichTextDisplay({
  content,
  label,
  mandatory = false
}: Readonly<RichTextDisplayProps>) {
  const sanitizedContent = DOMPurify.sanitize(content);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.innerHTML = sanitizedContent;
    }
  }, [sanitizedContent]);

  return (
    <Wrapper>
      {label && (
        <StyledLabel>
          {label}
          {mandatory && <span style={{ color: "#e74c3c" }}>*</span>}
        </StyledLabel>
      )}
      <DisplayContainer>
        <div ref={contentRef} />
      </DisplayContainer>
    </Wrapper>
  );
}

export default RichTextDisplay;
