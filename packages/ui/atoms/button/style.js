export const atomButton_style = {
  buttonSx: {
    border: '2px solid',
    borderColor: 'primary.main',
    borderRadius: '8px',
    '& .MuiLoadingButton-loadingIndicator': {
      color: 'primary.main',
    },
    '&.MuiLoadingButton-loading': {
      backgroundColor: 'primary.lighter',
    },
    '&:hover': {
      backgroundColor: 'primary.dark',
      borderColor: 'primary.dark',
    },
  },
};
