import { Box, Typography } from '@mui/material';
import { getDateFormat } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { CalenderColorIcon } from '../../atoms';
import { Drawer } from '../../atoms/drawer';
import { StepperDrawer_style } from './style';

function StepperDrawer(props) {
  const {
    className = '',
    headerName = '',
    rootStyle = {},
    stepperData = [],
    stepperDrawerOpen = false,
    closeStepperDrawer = () => false,
    ...rest
  } = props;

  return (
    <Drawer
      show={stepperDrawerOpen}
      header={headerName}
      drawerRightClose
      onCloseDrawer={() => closeStepperDrawer()}
      headerStyle={{
        fontSize: '16px',
        fontWeight: 600,
        // color: 'common.black200',
        textTransform: 'capitalize',
        textAlign: 'left',
      }}
      rootStyle={StepperDrawer_style.drawerSx}
      closeStyle={{
        // color: 'common.black',
        height: '16px',
        width: '14px',
        mr: 0.8,
      }}
      childrenStyle={{ p: 1, maxHeight: '60vh', mb: 0, pb: 0 }}
    >
      <Box sx={StepperDrawer_style.boxRootSx}>
        <Box sx={{ pl: '10px', pr: 2.5, mt: 1 }}>
          {stepperData?.map((val, index) => (
            <Box key={index} sx={StepperDrawer_style.contentWrapSx}>
              <Box
                sx={{
                  position: 'absolute',
                  borderRadius: '50%',
                  width: '25px',
                  height: '25px',
                  placeItems: 'center',
                  display: 'grid',
                }}
              >
                <Box
                  sx={{
                    ...StepperDrawer_style.stepNumberSx,
                    background: '#FFFFFF 0% 0% no-repeat padding-box',
                    border: '1px solid',
                    borderColor: 'grey.B300',
                    position: 'absolute',
                    width: '19px',
                    height: '19px',
                    display: 'grid',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // top: 0,
                    placeItems: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: '8px',
                      height: '8px',
                      background: '#747474 0% 0% no-repeat padding-box',
                      opacity: 1,
                      borderRadius: '50%',
                    }}
                  />
                </Box>
              </Box>

              <Box sx={StepperDrawer_style.stepPointsSx}>
                <Typography
                  sx={{
                    ...StepperDrawer_style.stepPointsHeadingSx,
                  }}
                  backgroundColor={val?.backgroundColor ?? 'yellow.200'}
                  color={val?.color ?? 'yellow.800'}
                >
                  {val?.title}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography sx={StepperDrawer_style.nameSx}>
                    {val?.subTitle}
                  </Typography>

                  {val?.role && (
                    <Typography
                      sx={{
                        ...StepperDrawer_style.roleSx,
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>Role: </span>
                      {val?.role}
                    </Typography>
                  )}
                </Box>
                {val?.reason && (
                  <Typography
                    sx={{
                      ...StepperDrawer_style.roleSxx,
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>Reason: </span>
                    {val?.reason}
                  </Typography>
                )}

                <Box display="flex" alignItems="center" marginBottom={2}>
                  <CalenderColorIcon
                    rootStyle={{ color: 'text.hint', marginRight: '8px' }}
                    height={10}
                    width={10}
                  />
                  <Typography sx={StepperDrawer_style.dateTimeSx}>
                    {`At ${getDateFormat(
                      val?.dateTime,
                      val?.dateTimeFormat ?? 'DD MMM, YYYY',
                    )}  `}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Drawer>
  );
}

StepperDrawer.propTypes = {
  className: PropTypes.string,
  headerName: PropTypes.string,
  rootStyle: PropTypes.object,
  stepperDrawerOpen: PropTypes.func,
  closeStepperDrawer: PropTypes.func,
  stepperData: PropTypes.array,
};

export { StepperDrawer };
