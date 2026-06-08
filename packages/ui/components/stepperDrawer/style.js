export const StepperDrawer_style = {
  boxRootSx: {
    display: 'grid',
    gap: 2,
  },

  contentWrapSx: {
    '&::before': {
      content: '""',
      color: 'grey.B400',
      position: 'absolute ',
      borderLeft: '2px dashed  !important',
      height: '100%',
      left: '11px',
      margin: '3px 1px',
    },
    '&:last-child': {
      '&: before': {
        borderLeft: '0px !important',
        content: '""',
      },
    },
    display: 'grid',
    position: 'relative',
  },
  stepNumberSx: {
    borderRadius: '50%',
    color: 'mbf.main',
    fontWeight: '700',
    fontSize: '10px',
    position: 'absolute ',
    textAlign: 'center',
    margin: '1px 1px',
    height: '19px',
    width: '19px',
  },
  stepPointsSx: {
    marginLeft: '12%',
  },
  stepPointsHeadingSx: {
    fontSize: '10px',
    borderRadius: '6px',
    padding: '4px 8px',
    width: 'fit-content',
  },
  nameSx: {
    fontSize: '10px',
    marginTop: '8px',
    marginBottom: '4px',
    color: 'text.label',
    fontWeight: 600,
  },
  dateTimeSx: {
    fontSize: '8px',
    color: 'text.label',
    // marginBottom: '20px',
  },
  dateTimeSxx: {
    fontSize: '12px',
    color: 'text.label',
    marginBottom: '20px',
    marginTop: '14px',
    marginBottom: '4px',
    marginLeft: '8px',
  },

  roleSx: {
    fontSize: '10px',
    color: 'grey.500',
    marginBottom: '20px',
    marginTop: '8px',
    marginBottom: '4px',
    marginLeft: '8px',
  },
  roleSxx: {
    fontSize: '10px',
    color: 'text.label',
    marginBottom: '20px',
    // marginTop: '4px',
    marginBottom: '8px',
    // marginLeft: '8px',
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
};
