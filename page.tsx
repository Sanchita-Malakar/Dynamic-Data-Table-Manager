"use client";

import ColumnModal from "./components/ColumnModal";
import Papa from "papaparse";
import { saveAs } from "file-saver";
import { useDispatch, useSelector } from "react-redux";
import { setData } from "../store/tableSlice";
import { useState } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Button } from "@mui/material";

export default function Home() {
  const dispatch = useDispatch();
  const { data } = useSelector((state: any) => state.table);
  const [selectedRowIds, setSelectedRowIds] = useState<number[]>([]);

  // Add new row
  const handleAddRow = () => {
    const newRow = { name: "", email: "", age: 0, role: "" };
    dispatch(setData([...data, newRow]));
  };

  // Edit first selected row
  const handleEditRow = () => {
    if (selectedRowIds.length === 0) {
      alert("Please select a row to edit!");
      return;
    }
    const index = selectedRowIds[0] - 1;
    const updatedData = [...data];
    const newName = prompt("Enter new name:", updatedData[index].name);
    if (newName !== null) {
      updatedData[index].name = newName;
      dispatch(setData(updatedData));
    }
  };


// Delete selected rows
const handleDeleteRow = () => {
  if (selectedRowIds.length === 0) {
    alert("Select at least one row to delete!");
    return;
  }

  // Filter out rows whose id is in selectedRowIds
  const remaining = data.filter((_row: any, index: number) => {
    // Use the row id from the DataGrid rows
    const rowId = index + 1; 
    return !selectedRowIds.includes(index + 1); 
  });

  dispatch(setData(
    data.filter((_: any, idx: number) => !selectedRowIds.includes(rows[idx].id))
  ));

  setSelectedRowIds([]); 
};



  // Add unique IDs
  type Row = { id: number; [key: string]: any };
  const rows: Row[] = (data || []).map((row: any, index: number): Row => ({
    id: index + 1,
    ...row,
  }));

  // Define columns
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Name", width: 150 },
    { field: "email", headerName: "Email", width: 200 },
    { field: "age", headerName: "Age", width: 100, type: "number" },
    { field: "role", headerName: "Role", width: 150 },
    { field: "department", headerName: "Department", width: 150 },
  { field: "location", headerName: "Location", width: 150 },
  { field: "joiningDate", headerName: "Joining Date", width: 150 },
  { field: "status", headerName: "Status", width: 120 },
  ];

  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  const [visibleColumns, setVisibleColumns] = useState(columns.map((c) => c.field));
  const displayedColumns = columns.filter((col) => visibleColumns.includes(col.field));

  const [search, setSearch] = useState("");

  // Filtered rows
  const filteredRows = rows.filter((row) =>
    Object.values(row).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  // Import CSV
  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target?.result;
      if (typeof text === "string") {
        const parsed = Papa.parse(text, { header: true });
        const parsedData = parsed.data as any[];
        dispatch(setData(parsedData));
      }
    };
    reader.readAsText(file);
  };

  // Export CSV
  const handleExportCSV = () => {
    const csvRows = [
      displayedColumns.map((col) => col.headerName).join(","),
      ...rows.map((row) =>
        displayedColumns.map((col) => (row as any)[col.field]).join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "table_export.csv");
  };

  return (
    <div style={{ height: 600, width: "90%", margin: "50px auto" }}>
      <h1 style={{ textAlign: "center" }}>Dynamic Data Table Manager</h1>

      {/* Search & Manage Columns */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: 20,
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 10, width: 300 }}
        />
        <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
          Manage Columns
        </Button>
      </div>

      {/* Import & Export */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <Button variant="contained" component="label" color="secondary">
          Import CSV
          <input type="file" accept=".csv" hidden onChange={handleImportCSV} />
        </Button>

        <Button variant="outlined" color="success" onClick={handleExportCSV}>
          Export CSV
        </Button>
      </div>

    
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <Button variant="contained" color="primary" onClick={handleAddRow}>
          Add Row
        </Button>

        <Button variant="contained" color="warning" onClick={handleEditRow}>
          Edit Row
        </Button>

        <Button variant="contained" color="error" onClick={handleDeleteRow}>
          Delete Row
        </Button>
      </div>

{/* Data Table */}
<DataGrid
  rows={filteredRows}
  columns={displayedColumns.map((col) => ({ ...col, editable: col.field !== "id" }))}
  checkboxSelection
  disableRowSelectionOnClick
  pageSizeOptions={[10]}
  initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
  onRowSelectionModelChange={(ids) => {
    let selected: number[] = [];
    
    if (Array.isArray(ids)) {
      selected = ids.map((id) => Number(id));
    } else if (ids && typeof ids === "object") {
      selected = Object.entries(ids)
        .filter(([, value]) => value)
        .map(([key]) => Number(key));
    } else if (ids != null) {
      selected = [Number(ids as any)];
    }
    setSelectedRowIds(selected);
  }}
  processRowUpdate={(newRow: any) => {
    
    const updatedData = data.map((row: any, i: number) =>
      i + 1 === newRow.id ? newRow : row
    );
    dispatch(setData(updatedData));
    return newRow;
  }}
  experimentalFeatures={{ newEditingApi: true } as any}
/>

      
      <ColumnModal
        open={open}
        onClose={handleClose}
        columns={columns.map((c) => c.field)}
        visibleColumns={visibleColumns}
        setVisibleColumns={setVisibleColumns}
      />
    </div>
  );
}
