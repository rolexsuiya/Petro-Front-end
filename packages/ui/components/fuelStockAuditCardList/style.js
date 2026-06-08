export const fuelStockAuditCardList_style = {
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
    pb: 1.5,
  },

  suggestionSx: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  boxSx: {
    p: 1.25,
    border: '2px solid',
    borderRadius: '8px',
    mr: 1,
    mt: 1,
    cursor: 'pointer',
  },

  date: {
    '& .react-datepicker__month-container': {
      color: 'grey.B200',
      // fontSize: '1rem',
      // fontFamily: 'Mulish',

      '& .react-datepicker__month': {
        padding: '1rem 0,',
      },
      '& .react-datepicker__year-dropdown': {},
      '& .react-datepicker__month-text': {
        display: 'inline-block',
        width: '5rem',
        margin: '0.5rem',
        fontSize: '1rem',
        padding: '0.2rem',
        '&:hover': {
          backgroundcolor: 'primary.dark',
        },
      },
    },
  },
  drawerSx: {
    '& .MuiDrawer-paperAnchorBottom': {
      boxSizing: 'border-box',
      maxWidth: {
        sm: 428,
      },
      right: 1,
      mx: {
        sm: 'auto',
      },
      borderRadius: '24px 24px 0px 0px',
    },
    px: 2.5,
    pb: 2,
  },
  suggestionSx: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  boxSx: {
    p: 1.25,
    border: '2px solid',
    borderRadius: '8px',
    mr: 1,
    cursor: 'pointer',
  },
};
