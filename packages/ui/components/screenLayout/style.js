export const screenlayout_style = {
  rootSx: {
    position: 'relative',
    width: '100%',
    minHeight: '100vh',
  },
  totalScreenSx: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },
  headerSx: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  appBarSx: {
    pl: 2.5,
    pr: 2.5,
    py: 2,
    boxSizing: 'border-box',
    bgcolor: 'primary.main',
    borderRadius: '0px 0px 24px 24px',
    boxShadow: '0px 0px 10px #00000029',
    position: 'fixed',
    top: 0,
    zIndex: '1000',
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: {
      sm: 425,
    },
    mx: {
      sm: 'auto',
    },
  },
  viewOnlySx: {
    pb: 2,
    pt: '269px',
    boxSizing: 'border-box',
    position: 'fixed',
    top: 0,
    zIndex: '1',
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: {
      sm: 425,
    },
    mx: {
      sm: 'auto',
    },
  },
  childrenSx: {
    pt: {
      // xs: 9,
    },
    pb: {
      xs: 10,
    },
  },
  childrenSx: {
    pt: {
      // xs: 8,
    },
    // pb: {
    //   xs: 14,
    // },
  },
  footerSx: {
    p: 3,
    position: 'fixed',
    bottom: 0,
    zIndex: '1000',
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: {
      sm: 425,
    },
    mx: {
      sm: 'auto',
    },
    boxSizing: 'border-box',
    bgcolor: 'common.white',
    borderTop: '1.3px dashed',
    borderColor: 'border.main',
    boxShadow: '0px -5px 10px #0000000A',
  },
  titleSx: {
    fontWeight: 600,
  },
  backIconSx: {
    cursor: 'pointer',
  },
};
