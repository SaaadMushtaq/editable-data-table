---
# Advanced Editable Data Table

A blazing-fast, feature-rich editable data table built with **React 18**, **Redux Toolkit**, **Material UI v5**, and **react-window**. Designed for high performance and a great UX, even with 10,000+ rows.
---

## ✨ Features

| Feature                  | Description                                          |
| ------------------------ | ---------------------------------------------------- |
| ✏️ Inline Editing        | Edit any cell, save/cancel per row                   |
| ↩️ Undo Changes          | Instantly revert any saved row to its original state |
| 📊 10,000+ Rows          | Deterministic, in-memory data generation             |
| 🪟 Virtual Scrolling     | `react-window` for smooth performance on big tables  |
| 📑 Pagination            | 25 / 50 / 100 rows per page                          |
| 🔼 Multi-Column Sort     | Add, reorder, toggle, and remove multiple sort levels in the Sort Panel or by Shift+clicking headers |
| 🔍 Per-Column Filtering  | Text substring & numeric range (e.g. `50000-80000`)  |
| ⬇️ CSV Export            | Export filtered data                                 |
| ⚠️ Unsaved Changes Guard | Warns before closing tab with unsaved edits          |
| 🗃️ Redux State           | All table state managed in Redux Toolkit             |

---

## 🚀 Setup Instructions

```bash
# 1. Clone the project
git clone <repo-url>
cd editable-data-table

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## 🏗️ Approach & Decisions

### State Management

- **Redux Toolkit**: All table data, drafts, dirty states, and undo snapshots are managed in a single Redux slice (`tableSlice`). This ensures a single source of truth, easy debugging, and enables features like per-row undo.

### Performance

- **Virtualization**: Uses `react-window` to render only visible rows when the page size is large, keeping the DOM light and fast.
- **Memoization**: Components like rows and cells are wrapped in `React.memo` to prevent unnecessary re-renders.
- **Smart Selectors**: The `useTableData` hook uses `useMemo` to efficiently compute filtered, sorted, and paginated data slices.

### Editing & Undo

- **Per-row editing**: Each row can be edited independently, with Save/Cancel actions.
- **Undo**: Before any edit, a snapshot is saved. Undo restores the original row and clears the dirty state.


### Sorting & Filtering

- **Multi-column sort**: Shift+click headers to add sort levels, or use the dedicated Sort Panel to add, reorder, toggle direction, or remove sort priorities. The sort order is visually indicated and can be changed interactively.
- **Flexible filtering**: Text columns use case-insensitive substring match; numeric columns support range syntax (`30000-60000`).

### Data Generation

- **Deterministic, local**: All data is generated locally using a seeded algorithm, ensuring reproducibility and zero network dependency.

---

## ⚠️ Known Limitations

- **All data in memory**: The table holds 10,000+ rows in RAM. For truly large datasets, a backend with server-side pagination/filtering is needed.
- **Virtual scrolling + sticky header**: When virtual scrolling is active, the table body is rendered as a `<div>`, so the HTML is not strictly semantic.
- **Date editing**: The `joinDate` field is currently a text field; a date-picker could be added for better UX.
- **No row-level validation feedback**: Numeric fields accept any string while editing; validation feedback (e.g., "must be a number") could be improved.

---


## 📁 Project Structure

```
src/
	App.tsx                # Main app shell, theme, and layout
	main.tsx               # Entry point, React + Redux provider
	index.css              # Global styles

	components/
		Navbar.tsx           # Top navigation bar
		UnsavedBanner.tsx    # Banner for unsaved changes warning
		ExportButton.tsx     # CSV export button
		DataTable/
			DataTable.tsx          # Main table logic, virtualization, and layout
			EditableCell.tsx       # Inline cell editing logic
			FilterDialog.tsx       # Per-column filter dialog
			Pagination.tsx         # Pagination controls
			SortPanel.tsx          # Multi-column sort panel (add, reorder, toggle, remove sorts)
			TableToolbar.tsx       # Toolbar with export/filter/dirty state
			VirtualRow.tsx         # Virtualized row rendering
			VirtualTableHeader.tsx # Table header with sort controls
			index.ts               # Barrel export

	constants/
		columns.ts           # Column definitions (id, label, type, etc.)
		dropdownOptions.ts   # Dropdown values for select fields

	hooks/
		useAppDispatch.ts    # Typed Redux dispatch hook
		useTableData.ts      # Memoized selector for filtered/sorted/paged data
		useUnsavedChanges.ts # Hook for unsaved changes detection

	store/
		index.ts             # Redux store setup
		tableSlice.ts        # Table state, reducers, and actions

	types/
		index.ts             # TypeScript types for rows, columns, state, etc.

	utils/
		exportUtils.ts       # CSV export helpers
		filterUtils.ts       # Filtering logic
		generateData.ts      # Deterministic data generation
		sortUtils.ts         # Multi-sort logic and helpers
		theme.ts             # MUI theme config
		validation.ts        # Field and draft validation
```

---
