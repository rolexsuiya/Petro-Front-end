import OtpBg from '@assets/otpBg.svg';

export const OtpSplash_style = {
  tickGifSx: {
    width: '150px',
    height: '150px',
  },
  rootSx: {
    minHeight: '100vh',
    background: 'linear-gradient(172deg, #5D9DEF 25%, #D6E8FF 100%)',
  },
  descTypoSx: {
    textAlign: 'center',
    fontSize: '20px',
    fontWeight: 600,
    color: '#fff',
  },
  containerSx: {
    height: '90vh',
    backgroundImage: `url(${OtpBg})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
  },
};
