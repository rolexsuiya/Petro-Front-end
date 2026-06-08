export const rootLayout_style = {
  rootSx: {
    bgcolor: 'white',
    maxWidth: {
      sm: 425,
    },
    mx: {
      sm: 'auto',
    },
    // pb: 4,
  },

  backgroundSx: {
    bgcolor: {
      sm: 'background.light',
    },
    boxShadow: {
      sm: '0px 0px 10px #efefef',
    },
    minHeight: '95vh',
    width: '100%',
    maxHeight: 'auto',
  },
  notifyCardSx: {
    bottom: '64px',
    width: '100%',
    maxWidth: '395px',
    m: '16px auto',
  },
  prescriptionTextSx: {
    fontSize: '14px',
    textAlign: 'center',
    fontWeight: 'medium',
    mt: 2.1,
    width: '300px',
    mx: 'auto',
    color: 'common.black100',
  },
  subtextSx: {
    fontSize: '12px',
    fontWeight: 400,
    width: '237px',
    mt: 2.1,
    mb: 1.85,
    mx: 'auto',
    color: 'common.black100',
  },
  cancelSx: {
    color: 'grey.700',
    fontSize: '32px',
    position: 'absolute',
    right: '17px',
    top: '-17px',
  },
  boxSx: {
    position: 'sticky',
    display: 'flex',
    flexDirection: 'column',
    bottom: '64px',
  },
  buttonSx: {
    bgcolor: 'primary.lighter',
    color: 'primary.main',
    '&:hover': {
      bgcolor: 'primary.lighter',
    },
  },
  slotDrawerSx: {
    '& .MuiDrawer-paperAnchorBottom': {
      height: '60vh',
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
    // p: 2,
    overflow: 'overlay',
  },
  headerSx: { p: 2, borderBottom: '1px solid', borderColor: 'border.main' },
  childrenSx: { p: 2, overflow: 'overlay' },
};
