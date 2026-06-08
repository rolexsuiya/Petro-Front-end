/* eslint-disable camelcase */
export const credit_customer_list_card_style = {
  rootSx: {},
  outlinedBox: {
    border: '1px solid',
    borderColor: 'primary.lighter',
    borderRadius: '8px',
  },
  activeOutlinedBox: {
    border: '1px solid ',
    borderColor: 'border.focus',
    borderRadius: '8px',
  },
  expandIconSx: {
    position: 'absolute',
  },
  patientTypo: {
    fontSize: '12px',
    color: 'text.hint',
    width: '200px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  profilepicSx: {
    width: '70px',
    height: '70px',
  },

  checkSecondDisabledStyle: {
    backgroundColor: 'background.A100',
    backgroundImage: 'background.A100',
    'input:hover ~ &': {
      backgroundColor: 'background.A100',
    },
  },
  ImageBoxSx: {
    height: 70,
    display: 'flex',
    justifyContent: 'center',
    cursor: 'pointer',
    background: 'grey.400',
  },
  adSx: {
    mt: 3,
    height: '48vh',
  },
  editIconSx: {
    // pr: 1.5,
    cursor: 'pointer',
  },
  insightsTextSxx: {
    fontSize: '10px',
    color: 'primary.main',
    fontWeight: 500,
  },
};
