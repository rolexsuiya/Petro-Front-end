export const add_view_credit_transaction_style = {
  PersonalTextSx: {
    fontSize: '14px',
    fontWeight: 600,
    color: 'common.black',
    textAlign: 'left',
    pb: 0.5,
  },
  vitalsTextSx: {
    fontSize: '14px',
    fontWeight: 600,
    color: 'common.black',
    textAlign: 'left',
    mb: 1,
  },
  endAdornmentTextSx: {
    fontSize: '12px',
    color: 'text.disabled',
    opacity: 1,
  },
  inputWidthSx: {
    width: '100%',
    marginTop: '4px',
  },

  inputFieldSx: {
    marginTop: '4px',
  },

  boxRootSx: {
    px: 2.5,
  },
  addBtnSx: {
    textTransform: 'none',
    height: '40px',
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
  applyBtnSx: {
    textTransform: 'none',
  },

  cancelBtnSx: {
    textTransform: 'none',
    backgroundColor: 'common.white',
    border: '2px solid',
    borderColor: 'primary.main',
    color: 'primary.main',
    '&:hover': {
      backgroundColor: 'primary.lighter',
    },
  },

  cancelBtnSxx: {
    p: 0,
    width: 'fit-content',
    textTransform: 'none',
    backgroundColor: 'common.white',
    border: '2px solid',
    borderColor: 'primary.main',
    color: 'primary.main',
    '&:hover': {
      backgroundColor: 'primary.lighter',
    },
  },
  nameFieldSx: {
    marginTop: '4px',
    '& .MuiOutlinedInput-root': {
      pl: '12px',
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
      },
    },
  },
  activeUploadFileSx: {
    border: '2px dashed',
    borderColor: 'primary.main',
    // opacity: '48%',
    height: '132px',
    // marginTop: 2,
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  uploadIconSx: {
    display: 'flex',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  browseTextSx: {
    fontSize: '14px',
    color: ' PrimaryTints.A100',
    opacity: '48%',
    textAlign: 'center',
    marginTop: '12px',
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

  titileSx: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#0E1824',
    pb: 0.7,
    pt: 1,
  },

  suggestionSx: {
    display: 'flex',
    flexWrap: 'wrap',
  },
  boxSxx: {
    pb: 1,
  },

  boxSx: {
    p: 1.25,
    border: '2px solid',
    borderRadius: '8px',
    mr: 1,
    mt: 1,
    cursor: 'pointer',
  },
};
