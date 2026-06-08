export const notificationPopup_style = {
  totalBoxSx: {
    backgroundColor: 'common.white',
    padding: '0px 20px 20px 20px',
    borderRadius: '8px',
    textAlign: 'center',
    width: '100%',
    maxWidth: '335px',
    margin: '0px auto',
  },
  imgSx: {
    width: '60px',
    height: '60px',
    margin: '0px auto',
  },
  titleSx: {
    fontSize: '20px',
    fontWeight: 600,
    pt: 1.5,
  },
  subTitleSx: {
    fontSize: '14px',
    pb: 3,
    pt: 2,
    px: 3.25,
  },
  totalBtnSx: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    columnGap: "20px"
  },
  notifyBtnSx: {
    width: '100%',
    maxWidth: '155px',
  },
  totalModalSx: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    border: '0px solid',
    boxShadow: 24,
    p: 4,
    outline: '0px',
  },
  notifyIconSx: {
    mt: 4,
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
};
