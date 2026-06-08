import { Label } from '@atoms/label';
import { Box, Grid, Typography } from '@mui/material';
import { useMaster } from '@petroleum/store/master';
import { useWorksheet } from '@petroleum/store/worksheet';
import {
  calculateTotalAmount,
  checkRolePermission,
  getTimeFormat,
  handleUploadFile,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt,
} from '@petroleum/utils';
import PropTypes from 'prop-types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button, Dropdown, InfoBanner, Input } from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { Drawer } from '../../atoms/drawer';
import { AddIcon } from '../../atoms/icons/iconSet4';
import { DeleteNotificationPopup } from '../deleteNotificationPopup';
import { StepperDrawer } from '../stepperDrawer';
import { WorksheetDetailCard } from '../worksheetDeatailCard';
import { add_view_worksheet_style } from './style';

export function AddViewWorksheetComponent(props) {
  const { className = '', worksheet_id, ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [changesMade, setChangesMade] = useState(false);
  const [alertOpen, setAlertOpen] = useState();
  const [stepperDrawerOpen, setStepperDrawerOpen] = useState(false);

  const {
    worksheetState,
    updateWorksheetData,
    updateWorksheetLogo,
    updateWorksheetDetailDrawerData,
    clearWorksheetDetailDrawerData,
    isIamValidToWorksheetDetails,
    getWorksheetHistoryById,
    worksheetLogLoading,
  } = useWorksheet();

  const { masterState, getEmployeeRoleByEmployeeId } = useMaster();
  const {
    employeeMasterData,
    pumpTypeWithPriceMasterData,
    userRoleByIdsMasterData,
  } = masterState;

  const {
    worksheetId,
    employeeId,
    roleTypeId,
    worksheetDate,
    worksheetStatus,
    worksheetStatusName,
    totalAmount,
    reason,
    worksheetDetails,
    worksheetDetailDrawerData,
    error,
    worksheetDetailsError,
    worksheetDetailIndex,
    deleteWorksheetDeatailData,
    worksheetHistoryData,
  } = worksheetState;
  const { index } = deleteWorksheetDeatailData;

  const closeStepperDrawer = () => {
    setStepperDrawerOpen(false);
  };

  // HANDLE WORKSHEET DATA CAHNGE
  const handleChangeWorksheet = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }

    await updateWorksheetData(key, value);

    if (
      key === 'employeeId' &&
      checkRolePermission('branchManager', authTokenData?.roles)
    ) {
      const res = await getEmployeeRoleByEmployeeId(value);
      if (Array.isArray(res) && res?.length === 1 && !worksheet_id) {
        await updateWorksheetData('roleTypeId', res?.[0]?.value);
      }
    }

    if (worksheetDetailIndex > -1) {
      setChangesMade(true);
    }
  };

  // HANDLE WORKSHEET DEATILS DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }

    if (key === 'pumpId') {
      const getPumpDataRes = await pumpTypeWithPriceMasterData.filter(
        (val) => val?.value === value,
      );
      updateWorksheetDetailDrawerData(
        key,
        value,
        getPumpDataRes?.[0]?.price,
        getPumpDataRes?.[0]?.pumpNumber,
        getPumpDataRes?.[0]?.pumpName,
      );
    } else {
      updateWorksheetDetailDrawerData(key, value);
    }

    if (worksheetDetailIndex > -1) {
      setChangesMade(true);
    }
  };

  const handleActivityPicUpload = async (e) => {
    const [res] = await handleUploadFile(e.target.files);

    if (res?.message === 'Upload Successfully!') {
      updateWorksheetLogo(res?.downloadUrl, res);
    }
  };

  const logoDelete = () => {
    updateWorksheetLogo('', {});
  };

  const addWorksheetDetails = () => {
    // CHECK EMPLOYEE (ONLY FOR BRANCH MANAGER)
    if (
      checkRolePermission('branchManager', authTokenData?.roles) &&
      !employeeId
    ) {
      toast.error(
        'Select the employee before proceeding to add the worksheet details.',
      );
    }
    if (roleTypeId) {
      setDrawerOpen(true);
    } else {
      toast.error(
        'Select the role type before proceeding to add the worksheet details.',
      );
    }
  };

  const onCancel = () => {
    clearWorksheetDetailDrawerData();
    setDrawerOpen(false);
    setChangesMade(false);
  };

  const onUpsertWorksheetDetail = async () => {
    if (worksheetDetailIndex > -1 && !changesMade) {
      return toast.error('Make changes to update.');
    }
    const result = await isIamValidToWorksheetDetails();

    if (result) {
      if (
        worksheetDetailDrawerData?.startTime >=
        worksheetDetailDrawerData?.endTime
      ) {
        toast.error('The end time must be later than the start time.');
      } else {
        // Update worksheet details
        if (worksheetDetailIndex > -1) {
          const worksheetDetailsCopy = JSON.parse(
            JSON.stringify(worksheetDetails),
          );

          worksheetDetailsCopy[worksheetDetailIndex] =
            worksheetDetailDrawerData;
          updateWorksheetData('worksheetDetails', worksheetDetailsCopy);
          const totalAmountRes = await calculateTotalAmount(
            worksheetDetailsCopy,
            'amount',
          );
          updateWorksheetData('totalAmount', totalAmountRes);
          onCancel();
        }
        // Add worksheet details
        else {
          const worksheetDetailsCopy = JSON.parse(
            JSON.stringify(worksheetDetails),
          );
          worksheetDetailsCopy.push(worksheetDetailDrawerData);
          updateWorksheetData('worksheetDetails', worksheetDetailsCopy);
          const totalAmountRes = await calculateTotalAmount(
            worksheetDetailsCopy,
            'amount',
          );
          updateWorksheetData('totalAmount', totalAmountRes);
          onCancel();
        }
      }
    }
  };

  const DeleteWorksheetModalOpenFun = (indexVal) => {
    updateWorksheetData('deleteWorksheetDeatailData', { index: indexVal });
    setAlertOpen(true);
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
    updateWorksheetData('deleteWorksheetDeatailData', { index: null });
  };

  // Delete worksheet info function
  const deleteClick = async () => {
    if (index > -1 && index < worksheetDetails?.length) {
      worksheetDetails.splice(index, 1);
    }
    onClose();
  };

  const onClickEdit = (indexVal, value) => {
    updateWorksheetData('worksheetDetailIndex', indexVal);
    updateWorksheetData('worksheetDetailDrawerData', value);
    setDrawerOpen(true);
  };

  const getWorksheetLog = async () => {
    const resCode = await getWorksheetHistoryById(worksheetId);
    if (resCode === 200) {
      setStepperDrawerOpen(true);
    }
  };

  return (
    <Box
      sx={add_view_worksheet_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      {worksheetId && (
        <Box mt={1}>
          <InfoBanner
            showIcon={false}
            message={`Worksheet Status : ${worksheetStatusName}`}
            buttonName={'Log'}
            buttonFnc={getWorksheetLog}
            showButton
            loading={worksheetLogLoading}
          />
        </Box>
      )}

      {checkRolePermission('branchManager', authTokenData?.roles) &&
        Array.isArray(employeeMasterData) &&
        employeeMasterData?.length > 0 &&
        !worksheetId && (
          <Box sx={add_view_worksheet_style?.boxSxx}>
            <Typography sx={add_view_worksheet_style.titileSx}>
              {' '}
              Choose Employee
            </Typography>
            <Box sx={add_view_worksheet_style.suggestionSx}>
              {employeeMasterData &&
                employeeMasterData.map((val, i) => (
                  <Box
                    id={val?.value}
                    key={i}
                    sx={{
                      ...add_view_worksheet_style.boxSx,
                      fontSize: '12px',
                      borderColor:
                        employeeId === val?.value
                          ? 'orangeTints.600'
                          : 'grey.400',
                      backgroundColor:
                        employeeId === val?.value
                          ? 'orangeTints.50'
                          : 'common.white',
                      color:
                        employeeId === val?.value
                          ? 'orangeTints.600'
                          : 'common.black300',
                      fontWeight: 500,
                    }}
                    onClick={() =>
                      checkRolePermission(
                        'branchManager',
                        authTokenData?.roles,
                      ) && worksheetStatus === null
                        ? handleChangeWorksheet('employeeId', val?.value)
                        : null
                    }
                  >
                    {val?.label}
                  </Box>
                ))}
            </Box>
            {!!error?.employeeId && (
              <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                {error?.employeeId}
              </Typography>
            )}
          </Box>
        )}

      {/* {Array.isArray(userRoleByIdsMasterData) &&
        userRoleByIdsMasterData?.length > 1 && ( */}
      <Box sx={add_view_worksheet_style?.boxSxx}>
        <Typography sx={add_view_worksheet_style.titileSx}>
          {' '}
          Choose Role Type
        </Typography>
        <Box sx={add_view_worksheet_style.suggestionSx}>
          {userRoleByIdsMasterData &&
            userRoleByIdsMasterData.map((val, i) => (
              <Box
                id={val?.value}
                key={i}
                sx={{
                  ...add_view_worksheet_style.boxSx,
                  fontSize: '12px',
                  borderColor:
                    roleTypeId === val?.value ? 'orangeTints.600' : 'grey.400',
                  backgroundColor:
                    roleTypeId === val?.value
                      ? 'orangeTints.50'
                      : 'common.white',
                  color:
                    roleTypeId === val?.value
                      ? 'orangeTints.600'
                      : 'common.black300',
                  fontWeight: 500,
                }}
                onClick={() =>
                  worksheetStatus === null ||
                  worksheetStatus === 1 ||
                  (checkRolePermission('employee', authTokenData?.roles) &&
                    worksheetStatus === 4)
                    ? handleChangeWorksheet('roleTypeId', val?.value)
                    : null
                }
              >
                {val?.label}
              </Box>
            ))}
        </Box>
        {!!error?.roleTypeId && (
          <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
            {error?.roleTypeId}
          </Typography>
        )}

        {Array.isArray(userRoleByIdsMasterData) &&
          userRoleByIdsMasterData?.length === 0 && (
            <Typography
              fontSize={10}
              fontWeight={400}
              sx={{
                pl: 2,
                color: 'text.secondary',
              }}
            >
              {'No roles found!'}
            </Typography>
          )}
      </Box>
      {/* // )} */}
      <Typography sx={add_view_worksheet_style.titileSx}>Basic Info</Typography>
      <Grid container spacing={1.5} pb={2}>
        {reason && reason?.length > 0 && worksheetStatus === 4 && (
          <Grid item xs={12} sm={12} md={12}>
            <Label>Rejected Reason</Label>
            <Box sx={add_view_worksheet_style.date}>
              <Input
                id="reason"
                textFieldStyle={add_view_worksheet_style.nameFieldSx}
                value={reason ?? ''}
                isMulti
                fullWidth
                disabled
                rowMax={3}
              />
            </Box>
          </Grid>
        )}

        <Grid item xs={12} sm={12} md={12}>
          <Label isRequired>Worksheet Date</Label>
          <Box sx={add_view_worksheet_style.date}>
            <DateRangePicker
              dateFormat="dd-MM-yyyy"
              startDate={worksheetDate ? new Date(worksheetDate) : ''}
              onChange={(value) =>
                handleChangeWorksheet('worksheetDate', value)
              }
              maxDate={new Date()}
              showYearDropdown
              showMonthDropdown
              readOnly={
                (worksheetId && worksheetStatus === 1) ||
                (checkRolePermission('employee', authTokenData?.roles) &&
                  (worksheetStatus === null ||
                    worksheetStatus === 1 ||
                    worksheetStatus === 4))
                  ? false
                  : true
              }
            />
            {!!error?.worksheetDate && (
              <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                {error?.worksheetDate}
              </Typography>
            )}
          </Box>
        </Grid>
      </Grid>

      <Grid
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          display: 'flex',
          pb: 1,
        }}
      >
        <Typography sx={add_view_worksheet_style.titileSx}>
          Sheet Info
          {roleTypeId === 6 && totalAmount > 0 && (
            <span style={{ fontSize: '10px', fontWeight: 100 }}>
              {' '}
              {`(Total Amount: ${numberToRupeeFormat(totalAmount)})`}
            </span>
          )}
        </Typography>

        {worksheetStatus === null ||
        worksheetStatus === 1 ||
        (checkRolePermission('employee', authTokenData?.roles) &&
          worksheetStatus === 4) ? (
          <Button
            startIcon={<AddIcon width={16} height={16} />}
            buttonStyle={add_view_worksheet_style.cancelBtnSxx}
            onClick={() => addWorksheetDetails()}
            size="small"
          >
            Add
          </Button>
        ) : null}
      </Grid>
      <Box>
        {Array.isArray(worksheetDetails) && worksheetDetails?.length > 0
          ? worksheetDetails.map(
              (val, i) =>
                val?.startTime && (
                  <WorksheetDetailCard
                    index={i}
                    value={val}
                    pumpNumber={val?.pumpNumber}
                    pumpName={val?.pumpName}
                    price={val?.fuelPrice}
                    startTime={
                      val?.startTime
                        ? getTimeFormat(val?.startTime, 'h:mm A')
                        : ''
                    }
                    endTime={
                      val?.endTime ? getTimeFormat(val?.endTime, 'h:mm A') : ''
                    }
                    amount={val?.amount}
                    quantity={val?.quantity}
                    rootStyle={{
                      my: 1.5,
                      border: '2px solid',
                      borderColor: 'primary.lighter',
                      '&:hover': {
                        borderColor: 'primary.light',
                      },
                    }}
                    DeleteWorksheetModalOpenFun={DeleteWorksheetModalOpenFun}
                    onClickEdit={onClickEdit}
                    isFuelPumpAttendant={roleTypeId === 6 ? true : false}
                    isView={
                      worksheetStatus === 2 ||
                      worksheetStatus === 3 ||
                      (worksheetStatus === 4 &&
                        checkRolePermission(
                          'superAdmin_admin_locationManager_branchManager',
                          authTokenData?.roles,
                        ))
                        ? true
                        : false
                    }
                  />
                ),
            )
          : null}
      </Box>

      {worksheetId &&
      worksheetStatus === 2 &&
      checkRolePermission('employee', authTokenData?.roles) ? (
        <Box my={2}>
          <InfoBanner
            message={
              worksheetStatus === 2 ? `Cannot update Submitted Worksheet!` : ''
            }
          />
        </Box>
      ) : worksheetId && worksheetStatus === 3 ? (
        <Box my={2}>
          <InfoBanner
            message={` Cannot change anything in Approved Worksheet!`}
          />
        </Box>
      ) : worksheetId &&
        worksheetStatus === 4 &&
        checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        ) ? (
        <Box my={2}>
          <InfoBanner
            message={`Cannot change anything in Rejected Worksheet!`}
          />
        </Box>
      ) : null}

      <Drawer
        show={drawerOpen}
        header={
          worksheetDetailIndex > -1
            ? 'Edit Worksheet Detail'
            : 'Add Worksheet Detail'
        }
        drawerRightClose
        onCloseDrawer={() => onCancel()}
        headerStyle={{
          fontSize: '16px',
          fontWeight: 600,
          textAlign: 'left',
        }}
        rootStyle={add_view_worksheet_style.drawerSx}
        closeStyle={{
          height: '16px',
          width: '14px',
          mr: 0.8,
        }}
        childrenStyle={{ p: 1 }}
        footer={
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              onClick={() => onCancel()}
              // disabled={loading}
              buttonStyle={add_view_worksheet_style.cancelBtnSx}
            >
              Cancel
            </Button>
            <Button
              onClick={() => onUpsertWorksheetDetail()}
              // loading={loading}
              buttonStyle={add_view_worksheet_style.applyBtnSx}
              // disabled={
              //   worksheetDetailIndex > -1 && !changesMade ? true : false
              // }
            >
              {worksheetDetailIndex > -1 ? 'Update' : 'Save'}
            </Button>
          </Box>
        }
      >
        <Box py={0.5} px={1} pb={1}>
          <Grid container spacing={2}>
            {roleTypeId === 6 && (
              <Grid item xs={6}>
                <Label isRequired>Choose Pump</Label>
                <Dropdown
                  selectOption={pumpTypeWithPriceMasterData}
                  datatestid="pumpId"
                  value={worksheetDetailDrawerData?.pumpId}
                  onChange={(value) => {
                    handleChange('pumpId', value?.target?.value);
                  }}
                  isError={!!worksheetDetailsError?.pumpId}
                  helperText={worksheetDetailsError?.pumpId}
                  disabled={
                    worksheetStatus === 2 ||
                    worksheetStatus === 3 ||
                    (worksheetStatus === 4 &&
                      checkRolePermission(
                        'superAdmin_admin_locationManager_branchManager',
                        authTokenData?.roles,
                      ))
                  }
                />
              </Grid>
            )}
            {roleTypeId === 6 && (
              <Grid item xs={6}>
                <Label htmlFor="fuelPrice">{'Fuel Price'}</Label>
                <Input
                  id="fuelPrice"
                  textFieldStyle={add_view_worksheet_style.nameFieldSx}
                  value={worksheetDetailDrawerData?.fuelPrice}
                  fullWidth
                  disabled
                />
              </Grid>
            )}
            {/* <Grid item xs={12} py={1}>
            {worksheetDetailDrawerData?.fileUrl?.length === 0 && (
              <Box sx={add_view_worksheet_style.activeUploadFileSx}>
                <Box
                  component="label"
                  sx={add_view_worksheet_style.uploadIconSx}
                >
                  <UploadIcon />
                  <input
                    hidden
                    name="img"
                    accept="image/*"
                    type="file"
                    id="uplodebtnv"
                    onChange={handleActivityPicUpload}
                  />
                </Box>
                <Box>
                  <Typography sx={add_view_worksheet_style.browseTextSx}>
                    Click to browse and upload
                  </Typography>
                </Box>
              </Box>
            )}
            {Array.isArray(worksheetDetailDrawerData?.fileUrl) &&
              worksheetDetailDrawerData?.fileUrl.length > 0 && (
                <Box py={1}>
                  {worksheetDetailDrawerData?.fileUrl.map((data, i) => (
                    <Box mb={1}>
                      <UploadCard
                        key={1}
                        icon={<UploadCloseIcon />}
                        name={data?.filename ?? ''}
                        fileSize={data?.size ?? ''}
                        imageURL={data?.downloadUrl ?? ''}
                        IconOnClick={logoDelete}
                      />
                    </Box>
                  ))}
                </Box>
              )}
          </Grid> */}
            <Grid item xs={6}>
              <Label isRequired> Start Time</Label>
              <Box sx={add_view_worksheet_style.date}>
                <DateRangePicker
                  dateFormat="h:mm aa"
                  startDate={
                    worksheetDetailDrawerData?.startTime
                      ? new Date(worksheetDetailDrawerData?.startTime)
                      : ''
                  }
                  onChange={(value) => handleChange('startTime', value)}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  timeCaption="Time"
                  readOnly={
                    worksheetStatus === 2 ||
                    worksheetStatus === 3 ||
                    (worksheetStatus === 4 &&
                      checkRolePermission(
                        'superAdmin_admin_locationManager_branchManager',
                        authTokenData?.roles,
                      ))
                  }
                  // popperPlacement="top-start"
                />
                {!!worksheetDetailsError?.startTime && (
                  <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                    {worksheetDetailsError?.startTime}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Label isRequired> End Time</Label>
              <Box sx={add_view_worksheet_style.date}>
                <DateRangePicker
                  dateFormat="h:mm aa"
                  startDate={
                    worksheetDetailDrawerData?.endTime
                      ? new Date(worksheetDetailDrawerData?.endTime)
                      : ''
                  }
                  onChange={(value) => handleChange('endTime', value)}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  timeCaption="Time"
                  readOnly={
                    worksheetStatus === 2 ||
                    worksheetStatus === 3 ||
                    (worksheetStatus === 4 &&
                      checkRolePermission(
                        'superAdmin_admin_locationManager_branchManager',
                        authTokenData?.roles,
                      ))
                  }
                />
                {!!worksheetDetailsError?.endTime && (
                  <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                    {worksheetDetailsError?.endTime}
                  </Typography>
                )}
              </Box>
            </Grid>
            {roleTypeId === 6 && (
              <Grid item xs={6}>
                <Label htmlFor="amount" isRequired>
                  {'Amount'}
                </Label>
                <Input
                  id="amount"
                  textFieldStyle={add_view_worksheet_style.nameFieldSx}
                  onChange={(e) => {
                    handleChange('amount', e.target.value, 7);
                  }}
                  isError={!!worksheetDetailsError?.amount}
                  errorMessage={worksheetDetailsError?.amount}
                  value={worksheetDetailDrawerData?.amount}
                  fullWidth
                  disabled={
                    worksheetStatus === 2 ||
                    worksheetStatus === 3 ||
                    (worksheetStatus === 4 &&
                      checkRolePermission(
                        'superAdmin_admin_locationManager_branchManager',
                        authTokenData?.roles,
                      ))
                  }
                />
              </Grid>
            )}
            {roleTypeId === 6 && (
              <Grid item xs={6}>
                <Label htmlFor="quantity">{'Quantity'}</Label>
                <Input
                  id="quantity"
                  textFieldStyle={add_view_worksheet_style.nameFieldSx}
                  value={worksheetDetailDrawerData?.quantity}
                  fullWidth
                  disabled
                />
              </Grid>
            )}
          </Grid>
        </Box>
      </Drawer>

      <DeleteNotificationPopup
        open={alertOpen}
        subTitleStyle={{
          fontWeight: 500,
        }}
        loading={false}
        subTitle={`Are you sure, You want delete sheet info?`}
        acceptButtonName="Delete"
        declineButtonName="Cancel"
        notifyBtnStyletwo={{
          bgcolor: 'primary.lighter',
          color: 'primary.main',
          '&:hover': {
            bgcolor: 'primary.lighter',
          },
        }}
        notifyBtnStyle={{
          bgcolor: 'primary.main',
          color: 'common.white',
        }}
        onDecline={onClose}
        onAccpet={deleteClick}
      />

      <StepperDrawer
        headerName="Worksheet Status Log"
        stepperDrawerOpen={stepperDrawerOpen}
        closeStepperDrawer={closeStepperDrawer}
        stepperData={
          Array.isArray(worksheetHistoryData) &&
          worksheetHistoryData?.length > 0
            ? worksheetHistoryData
            : []
        }
      />
    </Box>
  );
}

AddViewWorksheetComponent.propTypes = {
  className: PropTypes.node,
  sx: PropTypes.object,
};
