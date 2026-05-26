# Text Element Details Feature - Quick Start

## What Was Created

A complete feature to detect and display properties of selected text elements in your Canva app sidebar.

## Files Created/Modified

| File | Action | Purpose |
|------|--------|---------|
| `src/components/text_details.tsx` | Created | Main component with button, text detection, and display logic |
| `src/components/text_details.messages.ts` | Created | Internationalization messages |
| `src/pages/generate.tsx` | Modified | Added `<TextDetails />` component to sidebar |
| `TEXT_DETAILS_IMPLEMENTATION.md` | Created | Complete implementation guide |

## How to Use

1. **Run your Canva app** as usual
2. **Select one or more text elements** in the Canva editor
3. **Click the "Get Selected Text Details" button** in your app's sidebar
4. **View all extracted properties** displayed in organized cards

## Feature Highlights

✅ **Real-time detection** - Gets currently selected text elements from Canva  
✅ **Complete properties** - Extracts 12+ text properties (font, size, color, position, etc.)  
✅ **Clean UI** - Card-based layout with organized sections  
✅ **Error handling** - Shows "No text selected" or error messages  
✅ **No mock data** - Uses actual Canva SDK selection APIs  
✅ **Internationalized** - Full i18n support  

## Properties Displayed

- **Text Content** - The actual text string
- **Font Family** - Font name (Arial, Helvetica, etc.)
- **Font Size** - In pixels
- **Font Weight** - Weight value (400, 700, etc.)
- **Text Color** - Hex color with visual swatch
- **Alignment** - Left, center, right, justify
- **Line Height** - Line spacing value
- **Letter Spacing** - Character spacing
- **Position** - X, Y coordinates in pixels
- **Dimensions** - Width × Height in pixels
- **Rotation** - Rotation angle in degrees
- **Element ID** - Unique element identifier

## Key Functions Explained

### `handleGetTextDetails()`
- Triggered by button click
- Calls `selection.getCurrentPageElements()` from Canva SDK
- Filters for text elements only
- Extracts properties and updates state

### `extractTextProperties(element)`
- Takes a Canva element object
- Maps all relevant properties to structured format
- Handles missing properties with defaults

### Canva SDK: `selection.getCurrentPageElements()`
- Returns array of all selected elements on current page
- Only includes elements explicitly selected by user
- Returns full element objects with all properties

## Architecture

```
Generate Page
    └── TextDetails Component (NEW)
        ├── Button: "Get Selected Text Details"
        ├── State management (textElements, error, isLoading)
        ├── handleGetTextDetails() - Fetch handler
        ├── extractTextProperties() - Property mapper
        ├── TextDetailsCard - Display component
        │   └── PropertyRow - Individual property display
        └── Error/loading states
```

## Integration Points

- Integrated into `src/pages/generate.tsx` (sidebar)
- Uses same UI Kit components as other features
- Follows same patterns as PromptInput, ImageGrid
- Uses standard React Context approach
- Supports internationalization

## Canva SDK Concepts Used

- **@canva/design** package
- **selection.getCurrentPageElements()** API
- Element objects with type, id, content, transform properties
- Text elements with font, color, alignment properties

## Next Steps

1. Test the feature in your running app
2. Select text elements in the Canva editor
3. Click the button to see properties displayed
4. (Optional) Extend with more properties or features

See `TEXT_DETAILS_IMPLEMENTATION.md` for detailed documentation.
