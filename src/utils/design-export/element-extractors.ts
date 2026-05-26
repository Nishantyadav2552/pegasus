import type { ImageRef } from "@canva/asset";
import { getTemporaryUrl } from "@canva/asset";
import type { DesignEditing, RichtextRange } from "@canva/design";
import type {
  BaseExportedElement,
  ExportedElement,
  ExportedImageDetails,
  ExportedShapeDetails,
  ExportedTextDetails,
} from "src/types/design-export";

type PositionedElement = DesignEditing.Element;
type PageElement = DesignEditing.AbsoluteElement | DesignEditing.GroupContentElement;

const solidColorFromContainer = (
  container:
    | { ref?: { type?: string; color?: string } | undefined }
    | undefined,
): string | undefined => {
  const ref = container?.ref;
  if (ref && "type" in ref && ref.type === "solid" && "color" in ref) {
    return ref.color;
  }
  return undefined;
};

const buildBaseElement = (
  id: string,
  type: string,
  element: PositionedElement,
  layerIndex: number,
): BaseExportedElement => ({
  id,
  type,
  position: { x: element.left, y: element.top },
  width: element.width,
  height: element.height,
  rotation: element.rotation,
  opacity: 1 - element.transparency,
  layerIndex,
  locked: element.locked,
});

export const extractTextDetails = (text: RichtextRange): ExportedTextDetails => {
  const regions = text.readTextRegions();
  const formatting = regions.find((region) => region.formatting)?.formatting;

  return {
    content: text.readPlaintext(),
    fontFamily: formatting?.fontRef,
    fontSize: formatting?.fontSize,
    fontWeight: formatting?.fontWeight,
    alignment: formatting?.textAlign,
    color: formatting?.color,
  };
};

export const extractShapeDetails = (
  element: DesignEditing.ShapeElement,
): ExportedShapeDetails => {
  const paths = element.paths.toArray();
  const primaryPath = paths[0];

  return {
    fillColor: solidColorFromContainer(primaryPath?.fill.colorContainer),
    borderColor: solidColorFromContainer(primaryPath?.stroke?.colorContainer),
    borderWidth: primaryPath?.stroke?.weight,
  };
};

export const resolveImageUrl = async (
  imageRef: ImageRef,
): Promise<string | undefined> => {
  try {
    const result = await getTemporaryUrl({ type: "image", ref: imageRef });
    return result.url;
  } catch {
    return undefined;
  }
};

export const extractImageDetails = async (
  element: DesignEditing.RectElement,
): Promise<ExportedImageDetails | undefined> => {
  const media = element.fill.mediaContainer?.ref;

  if (!media || media.type !== "image") {
    return undefined;
  }

  const imageUrl = await resolveImageUrl(media.imageRef);

  return {
    imageUrl,
    imageRef: media.imageRef,
    dimensions: { width: element.width, height: element.height },
  };
};

export const extractRectFillDetails = (
  element: DesignEditing.RectElement,
): ExportedShapeDetails => ({
  fillColor: solidColorFromContainer(element.fill.colorContainer),
  borderColor: solidColorFromContainer(element.stroke?.colorContainer),
  borderWidth: element.stroke?.weight,
});

export const elementToExport = async (
  element: PageElement,
  id: string,
  layerIndex: number,
): Promise<ExportedElement> => {
  switch (element.type) {
    case "text": {
      return {
        ...buildBaseElement(id, "text", element, layerIndex),
        type: "text",
        text: extractTextDetails(element.text),
      };
    }
    case "shape": {
      return {
        ...buildBaseElement(id, "shape", element, layerIndex),
        type: "shape",
        shape: extractShapeDetails(element),
      };
    }
    case "rect": {
      const imageDetails = await extractImageDetails(element);

      if (imageDetails) {
        return {
          ...buildBaseElement(id, "image", element, layerIndex),
          type: "image",
          image: imageDetails,
        };
      }

      const fill = extractRectFillDetails(element);
      return {
        ...buildBaseElement(id, "rect", element, layerIndex),
        type: "rect",
        ...fill,
      };
    }
    case "embed": {
      return {
        ...buildBaseElement(id, "embed", element, layerIndex),
        type: "embed",
        url: element.url,
      };
    }
    case "group": {
      return {
        ...buildBaseElement(id, "unsupported", element, layerIndex),
        type: "unsupported",
        reason:
          "Group container exported as unsupported; child elements are exported separately.",
      };
    }
    case "unsupported":
    default: {
      return {
        ...buildBaseElement(id, "unsupported", element, layerIndex),
        type: "unsupported",
        reason: "Element type is not supported by the Design Editing API.",
      };
    }
  }
};
