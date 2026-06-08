export const add_view_credit_transaction_style = {
  rootSx: {
    display: 'grid',
    gap: 2,
    minHeight: '100vh',
  },
  boxRootSx: {
    px: 2.5,
  },
  buttonSx: {
    textTransform: 'none',
    backgroundColor: 'common.white',
    border: '2px solid',
    borderColor: 'primary.main',
    color: 'primary.main',
    '&:hover': {
      backgroundColor: 'primary.lighter',
    },
  },

  applyBtnSx: {
    textTransform: 'none',
  },

  rejectButtonSx: {
    textTransform: 'none',
    backgroundColor: 'error.main',
    border: '2px solid',
    borderColor: 'error.main',
    color: 'common.white',
    '&:hover': {
      backgroundColor: 'error.300',
    },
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
};
