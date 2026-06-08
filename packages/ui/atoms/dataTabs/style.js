export const dataTabs_style = {
  totalSx: {
    backgroundColor: 'primary.lighter',
    borderRadius: '8px',
    '& .MuiTabs-root': {
      borderRadius: '8px',
      minHeight: '40px',
    },
  },
  numberCountSx: {
    width: '24px',
    height: '24px',
    fontSize: '14px',
  },
  tabSx: {
    // textTransform: 'capitalize',
    minHeight: 0,
    p: '12px 0px',
    width: '100%',
    color: 'common.black50',
    fontSize: '10px',
    fontWeight: 500,
    '&.Mui-selected': {
      color: 'common.white',
      backgroundColor: 'primary.main',
      borderRadius: '8px',
      fontSize: '10px',
      p: '12px 0px',
      fontWeight: 600,
    },
  },

  underTab: {
    '& .MuiTabs-indicator': {
      backgroundColor: 'none',
      height: '0',
      px: 3,
    },
    '& .MuiTabs-flexContainer': {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: '8px',
      boxSizing: 'border-box',
      m: 0.5,
    },
    '& .MuiTabs-root': {
      borderRadius: '8px',
    },
  },

  searchFiledSx: {
    '& .MuiOutlinedInput-root': {
      py: 0.3,
      color: 'grey.A500',
      borderRadius: '8px',
      borderColor: 'primary.light',
      '&.Mui-focused fieldset': {
        borderColor: 'primary.light',
        color: 'common.black300',
        borderRadius: '8px',
      },
    },
    '& .MuiOutlinedInput-input': {
      fontSize: '14px',
      color: 'common.black300',
    },
  },
  switchSx: {
    '& .MuiSwitch-track': {
      backgroundColor: 'common.white',
      opacity: 1,
      border: 0,
    },
    '& .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track': {
      backgroundColor: 'common.white',
      opacity: 1,
    },
  },
  switchFont: {
    fontWeight: 600,
    fontSize: '16px',
    color: 'common.white',
    mr: 1,
  },
};
