import { openDesign } from "@canva/design";
import type { DesignExportPayload } from "src/types/design-export";
import { collectPageElements } from "./collect-page-elements";

export class DesignExportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DesignExportError";
  }
}

export const exportCurrentPageDesign = async (): Promise<DesignExportPayload> => {
  let payload: DesignExportPayload | undefined;

  await openDesign({ type: "current_page" }, async (session) => {
    const { page } = session;

    if (page.type === "unsupported") {
      throw new DesignExportError(
        "The current page type is not supported by the Design Editing API (for example, Canva Docs).",
      );
    }

    if (page.locked) {
      throw new DesignExportError(
        "The current page is locked and cannot be read.",
      );
    }

    const elements = await collectPageElements(page);

    payload = {
      exportedAt: new Date().toISOString(),
      page: {
        type: page.type,
        locked: page.locked,
        dimensions: page.dimensions
          ? {
              width: page.dimensions.width,
              height: page.dimensions.height,
            }
          : undefined,
      },
      elementCount: elements.length,
      elements,
    };
  });

  if (!payload) {
    throw new DesignExportError("Failed to read the current page.");
  }

  return payload;
};
