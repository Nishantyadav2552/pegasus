import { defineMessages } from "react-intl";

export const ExportElementsMessages = defineMessages({
  buttonLabel: {
    defaultMessage: "Export Canva Elements",
    description: "Button to export all elements from the current Canva page",
  },
  exporting: {
    defaultMessage: "Exporting elements…",
    description: "Loading state while design elements are being exported",
  },
  successSummary: {
    defaultMessage:
      "Exported {count, number} {count, plural, one {element} other {elements}}",
    description: "Summary after a successful design export",
  },
  savedToFile: {
    defaultMessage: "Saved to {filePath}",
    description: "Shows the server path where design-data.json was written",
  },
  jsonPreviewLabel: {
    defaultMessage: "Exported JSON",
    description: "Label above the scrollable JSON preview",
  },
  errorGeneric: {
    defaultMessage: "Could not export design elements",
    description: "Generic error when design export fails",
  },
  errorSaveFailed: {
    defaultMessage:
      "Design was read successfully but the file could not be saved: {reason}",
    description: "Error when JSON export succeeds but backend save fails",
  },
  unsupportedFeature: {
    defaultMessage:
      "Design export is not supported in this editor surface. Open the app in the Canva design editor.",
    description: "Error when openDesign API is unavailable",
  },
});
