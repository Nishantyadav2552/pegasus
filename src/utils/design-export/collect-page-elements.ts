import type { DesignEditing } from "@canva/design";
import type { ExportedElement } from "src/types/design-export";
import { elementToExport } from "./element-extractors";

const collectFromList = async (
  elements: readonly DesignEditing.AbsoluteElement[],
  idPrefix: string,
  startLayerIndex: number,
  output: ExportedElement[],
): Promise<number> => {
  let layerIndex = startLayerIndex;

  for (const [index, element] of elements.entries()) {
    if (element.type === "group") {
      const children = element.contents.toArray();
      layerIndex = await collectFromGroupContents(
        children,
        `${idPrefix}-group-${index}`,
        layerIndex,
        output,
      );
      continue;
    }

    const elementId = `${idPrefix}-element-${index}`;
    output.push(await elementToExport(element, elementId, layerIndex));
    layerIndex += 1;
  }

  return layerIndex;
};

const collectFromGroupContents = async (
  elements: readonly DesignEditing.GroupContentElement[],
  idPrefix: string,
  startLayerIndex: number,
  output: ExportedElement[],
): Promise<number> => {
  let layerIndex = startLayerIndex;

  for (const [index, element] of elements.entries()) {
    const elementId = `${idPrefix}-${index}`;
    output.push(await elementToExport(element, elementId, layerIndex));
    layerIndex += 1;
  }

  return layerIndex;
};

export const collectPageElements = async (
  page: DesignEditing.AbsolutePage,
): Promise<ExportedElement[]> => {
  const output: ExportedElement[] = [];
  const elements = page.elements.toArray();

  await collectFromList(elements, "page", 0, output);

  return output;
};
