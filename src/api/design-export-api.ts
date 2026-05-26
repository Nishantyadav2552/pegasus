import type { DesignExportPayload } from "src/types/design-export";

export interface SaveDesignExportResponse {
  filename: string;
  filePath: string;
  savedAt: string;
}

const SAVE_DESIGN_EXPORT_ENDPOINT = "/api/design-export";

const parseSaveError = (body: string, status: number): string => {
  try {
    const parsed = JSON.parse(body) as { message?: string; error?: string };
    if (parsed.message) {
      return parsed.message;
    }
    if (parsed.error) {
      return parsed.error;
    }
  } catch {
    // Response was not JSON.
  }

  return body || `Failed to save design export (${status})`;
};

export const saveDesignExportToServer = async (
  payload: DesignExportPayload,
): Promise<SaveDesignExportResponse> => {
  const url = new URL(SAVE_DESIGN_EXPORT_ENDPOINT, BACKEND_HOST);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(parseSaveError(body, res.status));
  }

  return (await res.json()) as SaveDesignExportResponse;
};
