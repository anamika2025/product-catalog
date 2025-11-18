// src/components/Product/ProductFilter.tsx
import React, { useState } from 'react';
import { Box, TextField, MenuItem, Button, Slider, Typography } from '@mui/material';

interface ProductFilterProps {
  categories: string[];
  onFilter: (category: string, minPrice: number, maxPrice: number) => void;
}

const ProductFilter: React.FC<ProductFilterProps> = ({ categories, onFilter }) => {
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);

  const handleFilter = () => {
    onFilter(category, priceRange[0], priceRange[1]);
  };

  return (
    <Box sx={{ padding: 2, border: '1px solid #ddd', margin: 2, borderRadius: 2 }}>
      <TextField
        select
        label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        fullWidth
        margin="normal"
      >
        <MenuItem value="">All Categories</MenuItem>
        {categories.map((cat) => (
          <MenuItem key={cat} value={cat}>
            {cat}
          </MenuItem>
        ))}
      </TextField>
      <Typography gutterBottom>Price Range</Typography>
      <Slider
        value={priceRange}
        onChange={(__, newValue) => setPriceRange(newValue as number[])}
        valueLabelDisplay="auto"
        min={0}
        max={1000}
      />
      <Button variant="contained" onClick={handleFilter} sx={{ marginTop: 2 }}>
        Apply Filters
      </Button>
    </Box>
  );
};

export default ProductFilter;
