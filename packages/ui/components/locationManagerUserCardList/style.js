export const locationManagerUserCardList_style = {
  searchFiledSx: {
    '& .MuiOutlinedInput-root': {
      py: 0.3,
      color: 'grey.A500',
      '& fieldset': {
        borderRadius: '8px',
        border: '1.5px solid',
        borderColor: 'border.main',
      },
      '&:hover fieldset': {
        borderColor: 'border.hover',
      },
      '&.Mui-focused fieldset': {
        borderColor: 'border.focus',
        color: 'common.black',
      },
    },
    '& .MuiOutlinedInput-input': {
      fontSize: '14px',
      color: 'common.black',
    },
  },
  filterBoxSx: {
    border: '1.5px solid',
    borderColor: 'primary.lighter',
    cursor: 'pointer',
    borderRadius: '8px',
    py: 1.5,
  },
};
