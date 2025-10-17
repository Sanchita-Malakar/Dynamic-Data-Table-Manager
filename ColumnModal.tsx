"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { useState } from "react";

interface ColumnModalProps {
  open: boolean;
  onClose: () => void;
  columns: string[];
  visibleColumns: string[];
  setVisibleColumns: (columns: string[]) => void;
}

export default function ColumnModal({
  open,
  onClose,
  columns,
  visibleColumns,
  setVisibleColumns,
}: ColumnModalProps) {
  const [tempVisible, setTempVisible] = useState<string[]>(visibleColumns);

  const handleToggle = (column: string) => {
    if (tempVisible.includes(column)) {
      setTempVisible(tempVisible.filter((col) => col !== column));
    } else {
      setTempVisible([...tempVisible, column]);
    }
  };

  const handleApply = () => {
    setVisibleColumns(tempVisible);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        {columns.map((col) => (
          <FormControlLabel
            key={col}
            control={
              <Checkbox
                checked={tempVisible.includes(col)}
                onChange={() => handleToggle(col)}
              />
            }
            label={col}
          />
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleApply} variant="contained">
          Apply
        </Button>
      </DialogActions>
    </Dialog>
  );
}
