import { defineMessages } from "react-intl";

export const TextDetailsMessages = defineMessages({
  buttonLabel: {
    defaultMessage: "Get Selected Text Details",
    description: "Button to fetch selected text element properties",
  },
  noTextSelected: {
    defaultMessage: "No text selected",
    description: "Message shown when no text element is selected",
  },
  textContent: {
    defaultMessage: "Text Content",
    description: "Label for text content property",
  },
  fontFamily: {
    defaultMessage: "Font Family",
    description: "Label for font family property",
  },
  fontSize: {
    defaultMessage: "Font Size",
    description: "Label for font size property",
  },
  fontWeight: {
    defaultMessage: "Font Weight",
    description: "Label for font weight property",
  },
  textColor: {
    defaultMessage: "Text Color",
    description: "Label for text color property",
  },
  alignment: {
    defaultMessage: "Alignment",
    description: "Label for text alignment property",
  },
  lineHeight: {
    defaultMessage: "Line Height",
    description: "Label for line height property",
  },
  letterSpacing: {
    defaultMessage: "Letter Spacing",
    description: "Label for letter spacing property",
  },
  position: {
    defaultMessage: "Position",
    description: "Label for element position (x, y)",
  },
  dimensions: {
    defaultMessage: "Dimensions",
    description: "Label for width and height",
  },
  rotation: {
    defaultMessage: "Rotation",
    description: "Label for element rotation",
  },
  elementId: {
    defaultMessage: "Element ID",
    description: "Label for element identifier",
  },
  error: {
    defaultMessage: "Error retrieving text details",
    description: "Error message when text details cannot be retrieved",
  },
  px: {
    defaultMessage: "px",
    description: "Pixels unit",
  },
  degrees: {
    defaultMessage: "°",
    description: "Degrees unit",
  },
});
