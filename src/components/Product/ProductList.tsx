import React from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../../types/Product';
import { GridWrapper } from '../GridWrapper';

interface ProductListProps {
  products: Product[];
}

const ProductList: React.FC<ProductListProps> = ({ products }) => {
  return (
    <GridWrapper container spacing={2} sx={{ padding: 2 }}>
      {products.map((product) => (
        <GridWrapper item xs={12} sm={6} md={4} lg={3} key={product.id}>
          <ProductCard product={product} />
        </GridWrapper>
      ))}
    </GridWrapper>
  );
};

export default ProductList;
