export const filter_drawer_style = {
  rootSx: {},
  drawerRootSx: {
    py: 1,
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
  applyBtnSx: {
    textTransform: 'none',
  },

  suggestionSx: {
    display: 'flex',
    flexWrap: 'wrap',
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
    p: 2.5,
  },
  mainSx: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'start',
    overflowY: 'scroll',
    width: '100%',
    cursor: 'pointer',
    scrollbarWidth: 'none !important',
    scrollBehavior: 'smooth',
    '&::-webkit-scrollbar': {
      display: 'none', // Chrome, Safari, and Edge
    },
  },
};
