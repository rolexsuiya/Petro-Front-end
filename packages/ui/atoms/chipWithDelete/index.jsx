import { Box } from '@mui/material';
import Chip from '@mui/material/Chip';
import React from 'react';
import { CloseIcon } from '../icons/iconSet4';

export function ChipWithDelete(props) {
  const {
    handleClick = () => false,
    handleDelete = () => false,
    className = '',
    options = [],
    ...rest
  } = props;

  return (
    <Box>
      <Box
        className={`${className}`}
        display="flex"
        gap={1}
        sx={{ my: 0.5 }}
        {...rest}
      >
        {options?.map((val, i) => {
          return (
            <Chip
              key={i}
              sx={{
                background: 'radial-gradient(circle, #D6E8FF, #EBF6FF)',
                height: 'auto',
                '& .MuiChip-label': {
                  color: 'primary.light',
                  fontSize: '8px',
                  fontWeight: '500',
                  padding: '4px 8px',
                },
              }}
              label={val?.name}
              onClick={() =>
                val?.isDefault === true ? null : handleClick(val, i)
              }
              onDelete={() =>
                val?.isDefault === true ? null : handleDelete(val, i)
              }
              deleteIcon={
                val?.isDefault === true ? (
                  <></>
                ) : (
                  <CloseIcon
                    rootStyle={{
                      color: 'primary.main',
                      width: '10px',
                      height: '10px',
                    }}
                  />
                )
              }
            />
          );
        })}
      </Box>
    </Box>
  );
}

ChipWithDelete.propTypes = {};
