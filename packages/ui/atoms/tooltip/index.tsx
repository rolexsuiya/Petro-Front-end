import * as React from 'react';
import { tooltipStyle } from './style';
import { Tooltip } from '@mui/material';

interface tooltip {
  title?: string;
  arrow?: boolean;
  placement?: any;
  rootSX?: any;
  children?: any;
}
export function Tooltips(props: tooltip) {
  const {
    title = 'view Status view Status',
    arrow = true,
    placement = 'right',
    children,
    rootSX = {},
  } = props;
  return (
    <Tooltip
      title={title}
      arrow={arrow}
      placement={placement}
      sx={{ ...tooltipStyle.rootSx, ...rootSX }}
    >
      {children}
    </Tooltip>
  );
}
