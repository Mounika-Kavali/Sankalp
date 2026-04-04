import {
  FormControl, InputLabel, MenuItem,
  Select, SelectChangeEvent
} from "@mui/material";

type SortKey = 'asc' | 'desc' | 'date';
interface SortedDataProps {
  sortKey: SortKey;
  sortChange: (_key: SortKey) => void;
  label?: string;
}

function SortedData({
  sortKey,
  sortChange,
  label = 'Sort By'
}: Readonly<SortedDataProps>) {
  const handleSortChange = (event: SelectChangeEvent<SortKey>) => {
    const newSortKey = event.target.value as SortKey; // Ensure it matches the type T
    sortChange(newSortKey);
  };
  return (
    <FormControl
      sx={{
        minWidth: 180,
        border: "none"
      }}
      size="small"
    >
      <InputLabel>{label ?? 'Sort By'}</InputLabel>
      <Select
        value={sortKey}
        label={label ?? 'Sort By'}
        onChange={handleSortChange}
      >
        <MenuItem value="asc">Ascending Order</MenuItem>
        <MenuItem value="desc">Descending Order</MenuItem>
        <MenuItem value="date">Recent Date</MenuItem>
      </Select>
    </FormControl>
  );
}
SortedData.defaultProps = {
  label: 'Sort By'
};
export default SortedData;
