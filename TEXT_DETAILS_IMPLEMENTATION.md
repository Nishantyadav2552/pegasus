# Text Element Details Feature - Implementation Guide

## Overview

This feature adds functionality to detect and display all text element properties from the Canva editor in your app sidebar. When you click "Get Selected Text Details", it fetches all selected text elements and displays their properties in a clean, readable card layout.

---

## Files Modified/Created

### 1. **[src/components/text_details.tsx](src/components/text_details.tsx)** (NEW)
The main component implementing the text selection and display functionality.

### 2. **[src/components/text_details.messages.ts](src/components/text_details.messages.ts)** (NEW)
Internationalization messages for the text details feature.

### 3. **[src/pages/generate.tsx](src/pages/generate.tsx)** (MODIFIED)
Added the `<TextDetails />` component to the generate page sidebar.

---

## Key Components & Functions

### **TextDetails Component**
Main React component that manages the entire feature.

**What it does:**
- Renders a button "Get Selected Text Details"
- Fetches selected text elements on button click
- Displays results in card format or "No text selected" message
- Handles loading and error states

**State Management:**
```typescript
const [textElements, setTextElements] = useState<TextElementProperties[]>([]);
const [error, setError] = useState<string>("");
const [isLoading, setIsLoading] = useState(false);
```

---

### **handleGetTextDetails() Function**
The main event handler triggered when the button is clicked.

**What it does:**
1. Sets loading state to true
2. Calls Canva SDK's `selection.getCurrentPageElements()`
3. Filters elements to get only text elements (`element.type === "text"`)
4. Extracts properties from each text element
5. Updates state or displays error message

**Code:**
```typescript
const handleGetTextDetails = async () => {
  try {
    setIsLoading(true);
    setError("");
    setTextElements([]);

    // Get all currently selected elements from the current page
    const selectedElements = await selection.getCurrentPageElements();

    // Filter for text elements only
    const textElementsArray = selectedElements.filter(
      (element: any) => element.type === "text",
    );

    if (textElementsArray.length === 0) {
      setTextElements([]);
      return;
    }

    // Extract properties from each text element
    const properties = textElementsArray.map((element: any) =>
      extractTextProperties(element),
    );

    setTextElements(properties);
  } catch (err) {
    // Handle errors
  }
};
```

---

### **extractTextProperties() Function**
Extracts all relevant text properties from a Canva element.

**What it does:**
- Takes a Canva element object
- Maps its properties to a structured `TextElementProperties` interface
- Returns an object with all available text properties

**Properties Extracted:**
- `id`: Element identifier
- `content`: Text content/string
- `fontFamily`: Font name
- `fontSize`: Font size in pixels
- `fontWeight`: Font weight value
- `textColor`: Text color in hex format
- `alignment`: Text alignment (left, center, right, justify)
- `lineHeight`: Line height value
- `letterSpacing`: Letter spacing value
- `x, y`: Position coordinates
- `width, height`: Dimensions
- `rotation`: Rotation angle in degrees

**Code:**
```typescript
const extractTextProperties = (element: any): TextElementProperties => {
  return {
    id: element.id || "",
    content: element.content?.text || "",
    fontFamily: element.content?.fontName || "",
    fontSize: element.content?.fontSize || 0,
    fontWeight: element.content?.fontWeight || 0,
    textColor: element.content?.color?.hex || "",
    alignment: element.content?.alignment || "",
    lineHeight: element.content?.lineHeight || 0,
    letterSpacing: element.content?.letterSpacing || 0,
    x: element.transform?.x || 0,
    y: element.transform?.y || 0,
    width: element.width || 0,
    height: element.height || 0,
    rotation: element.transform?.rotation || 0,
  };
};
```

---

### **TextDetailsCard Component**
Sub-component that renders a single text element's properties in card format.

**What it does:**
- Displays text content in a highlighted box
- Organizes properties in a two-column layout
- Shows text color with a visual color swatch
- Formats units (px, °) appropriately
- Uses conditional rendering to hide empty properties

---

### **PropertyRow Component**
Utility sub-component for displaying individual properties.

**What it does:**
- Renders a label and value pair
- Adds units (px, °, etc.) if provided
- Hides if value is empty/null/undefined
- Formats text with proper styling

---

## How the Canva Selection API Works

### **selection.getCurrentPageElements()**
```typescript
const selectedElements = await selection.getCurrentPageElements();
```

**What it does:**
- Returns an array of all currently selected elements on the active design page
- Works only with elements explicitly selected in the Canva editor
- Returns full element objects with type, id, and properties

**Returns:**
- Array of element objects
- Each element has properties like `type`, `id`, `width`, `height`, `transform`, `content`

**Usage:**
```typescript
// Get all selected elements
const elements = await selection.getCurrentPageElements();

// Filter for specific type (e.g., text)
const textElements = elements.filter(el => el.type === "text");

// Access properties
textElements.forEach(el => {
  console.log(el.content.text);        // Text content
  console.log(el.content.fontName);    // Font family
  console.log(el.content.fontSize);    // Font size
});
```

### **Element Structure**
```typescript
{
  id: "element_123",
  type: "text",  // Can be "text", "image", "group", "shape", etc.
  width: 200,
  height: 100,
  transform: {
    x: 50,
    y: 100,
    rotation: 0
  },
  content: {
    text: "Hello World",
    fontName: "Arial",
    fontSize: 24,
    fontWeight: 400,
    color: {
      hex: "#000000"
    },
    alignment: "left",
    lineHeight: 1.2,
    letterSpacing: 0
  }
}
```

---

## UI Flow

```
[User selects text element(s) in Canva]
          ↓
[User clicks "Get Selected Text Details" button]
          ↓
[Component calls selection.getCurrentPageElements()]
          ↓
[SDK returns array of selected elements]
          ↓
[Component filters for text elements]
          ↓
[Component extracts properties]
          ↓
[Results displayed in TextDetailsCard layout]
          ↓
[User sees all properties: font, size, color, position, etc.]
```

---

## Error Handling

The component handles two main error scenarios:

1. **No text selected**: Shows "No text selected" message
2. **SDK error**: Catches exceptions and displays error message with details

```typescript
try {
  // ... fetch and process
} catch (err) {
  const errorMessage = err instanceof Error ? err.message : "Unknown error";
  setError(`Error retrieving text details: ${errorMessage}`);
  setTextElements([]);
}
```

---

## Integration with Existing Code

### Where it's integrated:
**[src/pages/generate.tsx](src/pages/generate.tsx)** - Added to the sidebar page

### How it fits:
- Uses same UI kit components as other features (`@canva/app-ui-kit`)
- Uses same context and hooks pattern
- Follows same component structure and naming conventions
- Uses same internationalization approach

### Component Integration:
```typescript
// In src/pages/generate.tsx
import { TextDetails } from "src/components/text_details";

export const GeneratePage = () => (
  <Rows spacing="1u">
    <AppError />
    <PromptInput />
    <TextDetails />  {/* ← Added here */}
  </Rows>
);
```

---

## Using the Canva SDK

### Import Statement:
```typescript
import { selection } from "@canva/design";
```

### Available from @canva/design:
- `selection.getCurrentPageElements()` - Get selected elements (used here)
- Other operations: add elements, delete, edit, etc.

### Key Package:
- **@canva/design**: Design editing APIs
- **@canva/app-ui-kit**: UI components for sidebar

Both are already in `package.json` dependencies.

---

## Testing the Feature

1. **Open the Canva editor** with your app running
2. **Select one or more text elements** in the design
3. **Click the "Get Selected Text Details" button** in the sidebar
4. **View the displayed properties**:
   - Text content in a highlighted box
   - Font family and size
   - Font weight and alignment
   - Text color with color swatch
   - Line height and letter spacing
   - Position (X, Y coordinates)
   - Dimensions (width × height)
   - Rotation angle
   - Element ID

---

## Extending This Feature

### To add more properties:

1. Add property to `TextElementProperties` interface in `text_details.tsx`
2. Extract it in `extractTextProperties()` function
3. Add a `PropertyRow` in `TextDetailsCard` render
4. Add internationalization message in `text_details.messages.ts`

### Example: Adding opacity
```typescript
// 1. Add to interface
interface TextElementProperties {
  opacity?: number;
  // ...
}

// 2. Extract in function
const extractTextProperties = (element: any): TextElementProperties => {
  return {
    opacity: element.opacity || 1,
    // ...
  };
};

// 3. Display in card
<PropertyRow
  label={intl.formatMessage(Messages.opacity)}
  value={properties.opacity}
/>

// 4. Add message
opacity: {
  defaultMessage: "Opacity",
  description: "Label for opacity property",
},
```

---

## Summary

The **TextDetails** component provides a complete solution for:
- ✅ Detecting selected text elements in real-time
- ✅ Extracting all text properties from Canva SDK
- ✅ Displaying in clean, organized card layout
- ✅ Error handling and loading states
- ✅ Internationalization support
- ✅ Responsive UI following design system

No mock data is used—everything comes directly from the Canva SDK's selection API.
