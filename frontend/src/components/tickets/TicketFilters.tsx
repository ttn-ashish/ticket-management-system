import { Stack, TextField, MenuItem, Button } from '@mui/material';
import { useState } from 'react';
import { STATUSES } from '../../constants/statuses';
import type { TicketStatus } from '../../constants/statuses';

interface TicketFiltersProps {
  onFilter: (search: string, status: TicketStatus | '') => void;
}

const TicketFilters = ({ onFilter }: TicketFiltersProps) => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<TicketStatus | ''>('');

  const handleApply = () => onFilter(search, status);

  const handleClear = () => {
    setSearch('');
    setStatus('');
    onFilter('', '');
  };

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
      <TextField
        label="Search"
        size="small"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleApply()}
        sx={{ flex: 1 }}
      />
      <TextField
        select
        label="Status"
        size="small"
        value={status}
        onChange={(e) => setStatus(e.target.value as TicketStatus | '')}
        sx={{ minWidth: 160 }}
      >
        <MenuItem value="">All</MenuItem>
        {STATUSES.map((s) => (
          <MenuItem key={s} value={s}>
            {s}
          </MenuItem>
        ))}
      </TextField>
      <Button variant="contained" onClick={handleApply}>
        Apply
      </Button>
      <Button variant="outlined" onClick={handleClear}>
        Clear
      </Button>
    </Stack>
  );
};

export default TicketFilters;
