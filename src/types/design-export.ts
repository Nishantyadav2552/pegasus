export interface ElementPosition {
  x: number;
  y: number;
}

export interface ElementDimensions {
  width: number;
  height: number;
}

export interface BaseExportedElement {
  /** Synthetic id — the SDK does not expose stable element ids. */
  id: string;
  type: string;
  position: ElementPosition;
  width: number;
  height: number;
  rotation: number;
  /** 0–1 transparency from the editor (1 = fully opaque). */
  opacity: number;
  layerIndex: number;
  locked: boolean;
}

export interface ExportedTextDetails {
  content: string;
  /** Font asset reference when available (not a display name). */
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  alignment?: string;
  color?: string;
  /** Not exposed by the Design Editing API — included for schema completeness. */
  lineHeight?: number;
  /** Not exposed by the Design Editing API — included for schema completeness. */
  letterSpacing?: number;
}

export interface ExportedImageDetails {
  imageUrl?: string;
  imageRef?: string;
  altText?: string;
  dimensions: ElementDimensions;
}

export interface ExportedShapeDetails {
  fillColor?: string;
  borderColor?: string;
  borderWidth?: number;
}

export interface ExportedTextElement extends BaseExportedElement {
  type: "text";
  text: ExportedTextDetails;
}

export interface ExportedImageElement extends BaseExportedElement {
  type: "image";
  image: ExportedImageDetails;
}

export interface ExportedShapeElement extends BaseExportedElement {
  type: "shape";
  shape: ExportedShapeDetails;
}

export interface ExportedRectElement extends BaseExportedElement {
  type: "rect";
  fillColor?: string;
  borderColor?: string;
  borderWidth?: number;
}

export interface ExportedEmbedElement extends BaseExportedElement {
  type: "embed";
  url: string;
}

export interface ExportedUnsupportedElement extends BaseExportedElement {
  type: "unsupported";
  reason: string;
}

export type ExportedElement =
  | ExportedTextElement
  | ExportedImageElement
  | ExportedShapeElement
  | ExportedRectElement
  | ExportedEmbedElement
  | ExportedUnsupportedElement;

export interface DesignExportPayload {
  exportedAt: string;
  page: {
    type: string;
    locked: boolean;
    dimensions?: ElementDimensions;
  };
  elementCount: number;
  elements: ExportedElement[];
}
