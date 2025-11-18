// src/components/Product/ProductSearch.tsx
import React, { useState } from 'react';
import { TextField, Box, Button } from '@mui/material';

interface ProductSearchProps {
  onSearch: (searchTerm: string) => void;
}

const ProductSearch: React.FC<ProductSearchProps> = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    onSearch(searchTerm);
  };

  return (
    <Box sx={{ padding: 2, display: 'flex', gap: 2 }}>
      <TextField
        label="Search Products"
        variant="outlined"
        fullWidth
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <Button variant="contained" onClick={handleSearch}>
        Search
      </Button>
    </Box>
  );
};

export default ProductSearch;
