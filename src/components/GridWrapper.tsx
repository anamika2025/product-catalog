import React from 'react';
import { Grid as MuiGrid, type GridProps,  } from '@mui/material';

interface GridWrapperProps extends GridProps {
  children: React.ReactNode;
  item?: boolean;
xs?: boolean | number | "auto";
  sm?: boolean | number | "auto";
  md?: boolean | number | "auto";
  lg?: boolean | number | "auto";
  xl?: boolean | number | "auto";
}

export const GridWrapper: React.FC<GridWrapperProps> = ({ children, ...props }) => {
  return <MuiGrid {...props}>{children}</MuiGrid>;
};
