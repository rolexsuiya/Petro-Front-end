import { Box, Typography } from '@mui/material';
import { Tooltips } from '../../atoms';
import React from 'react';

function TruncatedText({ text, maxLength, trucktextStyle = {} }: any) {
  if (!text) {
    return null;
  }

  if (text.length <= maxLength) {
    return (
      <Typography
        sx={{
          fontSize: '10px !important',
          fontWeight: 400,
          color: 'neutral.600',
          ...trucktextStyle,
        }}
      >
        {text}
      </Typography>
    );
  }

  // const truncatedText = text ? `${text?.substring(0, maxLength)}...` : '';
  const truncatedText =
    typeof text === 'string' && text?.length > 0
      ? `${text?.substring(0, maxLength)}...`
      : typeof text === 'number'
        ? text
        : '';

  return (
    <Box
      sx={{
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
    >
      <Tooltips
        title={text}
        placement={'top'}
        rootSX={{
          maxWidth: '250px',
          fontSize: '10px !important',
        }}
      >
        <Typography
          sx={{
            fontSize: '10px !important',
            fontWeight: 400,
            color: 'neutral.600',
            ...trucktextStyle,
          }}
        >
          {truncatedText}
        </Typography>
      </Tooltips>
    </Box>
  );
}

export { TruncatedText };
