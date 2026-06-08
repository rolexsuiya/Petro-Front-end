export const locationBranchInsightsCard_style = {
  insightsTextSx: {
    fontSize: '14px',
    color: 'text.primary',
    fontWeight: 500,
    p: 1,
    ml: 1,
  },
  cardSx: {
    boxShadow: '0px 4px 16px #EBF6FF',
    borderRadius: '8px',
    width: '100%',
    height: '100%',
    bgcolor: 'common.white',
    margin: '12px 0px',
    // mb: 6.5,
  },
  skeletonRoot: {
    borderRadius: 2,
    backgroundColor: 'primaryTints.300',
    '&::after': {
      background:
        'linear-gradient( 90deg,transparent,rgba(255,255,255, 0.3),transparent)',
    },
  },
  insightsWrapperSx: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2,1fr)',
    rowGap: 1,
    columnGap: 1,
    pb: 2,
    px: 2,
    pt: 1,
  },

  card: {
    // background: '#EBF6FF',
    background: 'radial-gradient(circle, #D6E8FF, #EBF6FF)',
    borderRadius: '10px',
    p: 1,
    cursor: 'pointer',
  },
  membersTextSx: {
    fontSize: '10px',
    color: 'text.hint',
  },
  numberSx: {
    fontSize: '20px',
    color: 'common.black50',
    fontWeight: 600,
  },
  iconsWithTextSx: {
    display: 'flex',
    alignItems: 'center',
    gap: 1.5,
  },
};
