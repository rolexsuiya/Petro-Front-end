export const companyCardList_style = {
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
  previousButtonSx: {
    bgcolor: '#fff',
    boxShadow: '0px 0px 12px -4px #b7b7b7',
    // position: 'fixed',
    // textTransform: 'capitalize',
    height: 30,
    // top: 72,
    // zIndex: '1000',
    left: 0,
    right: 0,
    color: 'primary.main',
    width: '100%',
    maxWidth: 'fit-content',
    marginLeft: 'auto',
    marginRight: 'auto',
    borderRadius: '16px',
    mx: {
      sm: 'auto',
    },
    '&:hover': {
      bgcolor: '#fff',
      color: 'primary.main',
    },
  },
  cancelBtnSx: {
    width: 'fit-content',
    textTransform: 'none',
    backgroundColor: 'common.white',
    border: '1px solid',
    borderColor: 'primary.main',
    color: 'primary.main',
    borderRadius: '20px',
    padding: '4px 8px',
    '&:hover': {
      backgroundColor: 'primary.lighter',
    },
  },
};
