import type { DesignExportPayload } from "src/types/design-export";

export const DESIGN_EXPORT_FILENAME = "design-data.json";

export const serializeDesignExport = (payload: DesignExportPayload): string =>
  JSON.stringify(payload, null, 2);

export const downloadDesignExportJson = (payload: DesignExportPayload): void => {
  const json = serializeDesignExport(payload);
  const blob = new Blob([json], { type: "application/json" });
  const objectUrl = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = DESIGN_EXPORT_FILENAME;
  anchor.click();

  URL.revokeObjectURL(objectUrl);
};
