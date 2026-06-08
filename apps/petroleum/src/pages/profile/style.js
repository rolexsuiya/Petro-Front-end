export const profileView_style = {
  paperSx: {
    px: 2.5,
    pt: 2.5,
    pb: 4,
    position: 'relative',
    backgroundColor: 'primaryGreyishTints.50',
    borderRadius: '0px',

    height: '50vh',
  },
  profileSx: {
    fontSize: '46px',
    color: 'primary.main',
    backgroundColor: 'primary.lighter',
    width: '106px',
    height: '106px',
    border: '2px solid',
    borderColor: 'common.white',
    borderRadius: '8px',
  },
  subnameSx: {
    color: 'common.black',
    fontWeight: 400,
    // pb: 0.75,
  },
  profilexSx: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  linkSx: {
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    position: 'absolute',
    cursor: 'pointer',
    right: '20px',
    color: 'primary.main',
  },
  logoutSx: {
    backgroundColor: 'transparent',
    px: 0,
    py: 0,
    cursor: 'pointer',
    borderRadius: '0px',
    '&:hover': {
      backgroundColor: 'transparent',
    },
  },
  logoutConfirmSx: {
    textAlign: 'Center',
    py: 4.5,
  },
  callButtonSx: {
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
  profileContainer: {
    minHeight: '100vh',
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  headerSection: {
    backgroundColor: 'primary.main',
    padding: '2rem 1.5rem 4rem 1.5rem',
    position: 'relative',
    borderBottomLeftRadius: '32px',
    borderBottomRightRadius: '32px',
  },
  profileCard: {
    background: 'white',
    borderRadius: '8px',
    padding: '2rem',
    marginTop: '-2rem',
    boxShadow:
      '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    position: 'relative',
    zIndex: '10',
  },
  profilePicture: {
    width: '96px',
    height: '96px',
    backgroundColor: 'primary.lighter',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeSx: {
    '.css-1tkiqnl-MuiBadge-badge': {
      bottom: '10%',
      right: '10%',
    },
  },
  cameraSx: {
    backgroundColor: 'common.white',
    borderRadius: '50px',
    border: '2px solid',
    borderColor: 'common.white',
    '&:hover': {
      backgroundColor: 'common.white',
      borderColor: 'primaryTints.A200',
      border: '2px solid',
    },
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '32px',
    width: '32px',
  },

  buttonSx: {
    bgcolor: '#DFF7F3',
    color: 'primary.main',
    '&:hover': {
      bgcolor: '#DFF7F3',
    },
  },
  callButtonSxx: {
    textTransform: 'none',
    borderColor: 'error.main',
    borderRadius: 2,
    bgcolor: 'error.main',
    '&:hover': {
      bgcolor: 'error.main',
    },
  },
};
