import { Box, Grid } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useMaster } from '@petroleum/store/master';
import { useWorksheet } from '@petroleum/store/worksheet';
import { ApprovalIcon, Button, Input, Label } from '@petroleum/ui/atoms';
import { Drawer } from '@petroleum/ui/atoms/drawer';
import { AddViewWorksheetComponent } from '@petroleum/ui/components/addViewWorksheet';
import { DeleteNotificationPopup } from '@petroleum/ui/components/deleteNotificationPopup';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { add_view_worksheet_style } from './style';

export default function AddViewWorksheet(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertOpenBranchManager, setAlertOpenBranchManager] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET WORKSHEET ID FROM PARAMS
  const { worksheet_id } = useParams();

  const {
    loading,
    rejectLoading,
    submitLoading,
    approvalLoading,
    clearEditWorksheetData,
    isIamValidToSave,
    upsertWorksheet,
    approveWorksheet,
    rejectWorksheet,
    getWorksheetDataById,
    updateWorksheetData,
    worksheetState,
    upsertWorksheetByBranchManager,
  } = useWorksheet();

  const { worksheetStatus, reason, worksheetDetails } = worksheetState;

  const {
    getPumpTypeWithPriceMasterData,
    getUserRoleByIdsMasterData,
    getEmployeeMasterData,
    getEmployeeRoleByEmployeeId,
    updateMasterState,
  } = useMaster();

  // CANCEL WORKSHEET UPSERT
  const backToFnc = () => {
    clearEditWorksheetData();
    navigate(-1);
  };

  const buttonFnc = () => {
    clearEditWorksheetData();
  };

  const cancelFnc = () => {
    clearEditWorksheetData();
    navigate(petroleumRoutes?.worksheet);
  };

  const onRejectWorksheet = async () => {
    if (reason === '') {
      return toast.error('Enter reason');
    }
    const resCode = await rejectWorksheet();
    if (resCode === 200) {
      clearEditWorksheetData();
      setDrawerOpen(false);
      navigate(petroleumRoutes?.worksheet);
    }
  };

  // WORKSHEET UPSERT
  const onUpsertWorksheet = async (type) => {
    if (type === 4) {
      setDrawerOpen(true);
    } else if (type === 3) {
      setAlertOpen(true);
    } else {
      const result = isIamValidToSave(authTokenData?.roles);
      if (result) {
        if (Array.isArray(worksheetDetails) && worksheetDetails?.length > 0) {
          const resCode = await upsertWorksheet(type);
          if (resCode === 200) {
            clearEditWorksheetData();
            navigate(petroleumRoutes?.worksheet);
          }
        } else {
          toast.error(
            type === 1
              ? 'Add at least one sheet to save the worksheet.'
              : 'Add at least one sheet to submit the worksheet.',
          );
        }
      }
    }
  };

  // WORKSHEET UPSERT
  const onUpsertWorksheetByManager = async (type) => {
    if (type === 'Approve') {
      setAlertOpenBranchManager(true);
    } else {
      const result = isIamValidToSave(authTokenData?.roles);
      if (result) {
        if (Array.isArray(worksheetDetails) && worksheetDetails?.length > 0) {
          const resCode = await upsertWorksheetByBranchManager(type);
          if (resCode === 200) {
            clearEditWorksheetData();
            navigate(petroleumRoutes?.worksheet);
          }
        } else {
          toast.error(
            type === 'Submit'
              ? 'Add at least one sheet to submit the worksheet.'
              : 'Add at least one sheet to approve the worksheet.',
          );
        }
      }
    }
  };

  const onCancelRejectDrawer = () => {
    setDrawerOpen(false);
    updateWorksheetData('reason', '');
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
  };

  // Delete modal close function
  const onCloseBranchManager = () => {
    setAlertOpenBranchManager(false);
  };

  // Approve worksheet info function
  const approveClick = async () => {
    const resCode = await approveWorksheet();
    if (resCode === 200) {
      clearEditWorksheetData();
      navigate(petroleumRoutes?.worksheet);
      onClose();
    } else if (resCode === 401) {
      onClose();
    }
  };

  // Approve worksheet info function
  const approveClickBranchManager = async () => {
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      if (Array.isArray(worksheetDetails) && worksheetDetails?.length > 0) {
        const resCode = await upsertWorksheetByBranchManager('Approve');
        if (resCode === 200) {
          clearEditWorksheetData();
          navigate(petroleumRoutes?.worksheet);
          onCloseBranchManager();
        } else if (resCode === 401) {
          onCloseBranchManager();
        }
      } else {
        toast.error('Add at least one sheet to approve the worksheet.');
      }
    }
  };

  // HANDLE WORKSHEET DEATILS DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updateWorksheetData(key, value);
  };

  const getInitialData = async () => {
    await getWorksheetDataById(
      worksheet_id,
      checkRolePermission('branchManager', authTokenData?.roles) ? true : false,
    );
  };

  const initialCall = async () => {
    // GET EMPLOYEE LIST BY BRANCH ID (ONLY FOR BRANCH MANAGER)
    if (checkRolePermission('branchManager', authTokenData?.roles)) {
      const ress = await getEmployeeMasterData(authTokenData?.branchId);
      if (Array.isArray(ress) && ress?.length === 1 && !worksheet_id) {
        await updateWorksheetData('employeeId', ress?.[0]?.value);
        await getEmployeeRoleByEmployeeId(ress?.[0]?.value);
      }
    }

    await getPumpTypeWithPriceMasterData();

    if (checkRolePermission('employee', authTokenData?.roles)) {
      const res = await getUserRoleByIdsMasterData(authTokenData?.roles);
      if (Array.isArray(res) && res?.length === 1 && !worksheet_id) {
        updateWorksheetData('roleTypeId', res?.[0]?.value);
      }
    } else if (!worksheet_id) {
      updateMasterState('userRoleByIdsMasterData', []);
    }
    if (worksheet_id && worksheet_id?.length > 0) {
      await getInitialData();
    }
  };

  // GET WORKSHEET DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box
      sx={add_view_worksheet_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_view_worksheet_style.boxRootSx}>
        <Screenlayout
          title={
            worksheet_id &&
            worksheetStatus === 1 &&
            checkRolePermission('employee', authTokenData?.roles)
              ? 'Edit Worksheet'
              : (worksheet_id &&
                    (worksheetStatus === 2 || worksheetStatus === 3) &&
                    checkRolePermission('employee', authTokenData?.roles)) ||
                  (worksheet_id &&
                    (worksheetStatus === 3 || worksheetStatus === 4) &&
                    checkRolePermission(
                      'superAdmin_admin_locationManager_branchManager',
                      authTokenData?.roles,
                    ))
                ? 'View Worksheet'
                : worksheet_id &&
                    worksheetStatus === 2 &&
                    checkRolePermission(
                      'superAdmin_admin_locationManager_branchManager',
                      authTokenData?.roles,
                    )
                  ? 'Review Worksheet'
                  : !worksheet_id
                    ? 'Add Worksheet'
                    : ''
          }
          backRequired
          // backRoute={petroleumRoutes?.worksheet}
          backRouteFnc={backToFnc}
          icon={'clear'}
          buttonName={'Clear'}
          buttonFnc={buttonFnc}
          buttonRequired={
            !worksheet_id || (worksheet_id && worksheetStatus === 1)
              ? true
              : false
          }
          footer={
            checkRolePermission('employee', authTokenData?.roles) &&
            worksheetStatus === 4 ? (
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  buttonStyle={add_view_worksheet_style.cancelBtnSx}
                  onClick={() => cancelFnc()}
                  disabled={submitLoading === true ? true : false}
                >
                  Cancel
                </Button>

                <Button
                  buttonStyle={add_view_worksheet_style.applyBtnSx}
                  onClick={() => onUpsertWorksheet(2)}
                  loading={submitLoading}
                >
                  Re-Submit
                </Button>
              </Box>
            ) : checkRolePermission('employee', authTokenData?.roles) &&
              (!worksheet_id || worksheetStatus === 1) ? (
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  buttonStyle={add_view_worksheet_style.applyBtnSx}
                  onClick={() => onUpsertWorksheet(1)}
                  disabled={submitLoading === true ? true : false}
                  loading={loading}
                >
                  Save
                </Button>

                <Button
                  buttonStyle={add_view_worksheet_style.applyBtnSx}
                  onClick={() => onUpsertWorksheet(2)}
                  disabled={loading === true ? true : false}
                  loading={submitLoading}
                >
                  Save & Submit
                </Button>
              </Box>
            ) : checkRolePermission(
                'superAdmin_admin_locationManager_branchManager',
                authTokenData?.roles,
              ) &&
              worksheet_id &&
              worksheetStatus === 2 ? (
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  buttonStyle={add_view_worksheet_style.rejectButtonSx}
                  onClick={() => onUpsertWorksheet(4)}
                  disabled={submitLoading === true ? true : false}
                  loading={loading}
                >
                  Reject
                </Button>

                <Button
                  buttonStyle={add_view_worksheet_style.applyBtnSx}
                  onClick={() => onUpsertWorksheet(3)}
                  disabled={loading === true ? true : false}
                  loading={submitLoading}
                >
                  Approve
                </Button>
              </Box>
            ) : checkRolePermission('branchManager', authTokenData?.roles) &&
              !worksheet_id &&
              worksheetStatus === null ? (
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  buttonStyle={add_view_worksheet_style.cancelBtnSx}
                  onClick={() => cancelFnc()}
                  disabled={submitLoading === true ? true : false}
                >
                  Cancel
                </Button>

                <Button
                  buttonStyle={add_view_worksheet_style.applyBtnSx}
                  onClick={() => onUpsertWorksheetByManager('Submit')}
                  loading={submitLoading}
                >
                  Submit
                </Button>
              </Box>
            ) : (
              <></>
            )
          }
          notshowFooter={
            (worksheet_id &&
              (worksheetStatus === 2 || worksheetStatus === 3) &&
              checkRolePermission('employee', authTokenData?.roles)) ||
            (worksheet_id &&
              (worksheetStatus === 1 ||
                worksheetStatus === 3 ||
                worksheetStatus === 4) &&
              checkRolePermission(
                'superAdmin_admin_locationManager_branchManager',
                authTokenData?.roles,
              ))
          }
        >
          <AddViewWorksheetComponent worksheet_id={worksheet_id} />

          <DeleteNotificationPopup
            open={alertOpen}
            subTitleStyle={{
              fontWeight: 500,
            }}
            loading={approvalLoading}
            subTitle={`Are you sure you want to approve this worksheet? Once approved, no changes can be made.`}
            acceptButtonName="Yes, Approve"
            declineButtonName="No, Cancel"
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
            onAccpet={approveClick}
            icon={<ApprovalIcon />}
          />

          <DeleteNotificationPopup
            open={alertOpenBranchManager}
            subTitleStyle={{
              fontWeight: 500,
            }}
            loading={approvalLoading}
            subTitle={`Are you sure you want to approve this worksheet? Once approved, no changes can be made.`}
            acceptButtonName="Yes, Approve"
            declineButtonName="No, Cancel"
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
            onDecline={onCloseBranchManager}
            onAccpet={approveClickBranchManager}
            icon={<ApprovalIcon />}
          />

          <Drawer
            show={drawerOpen}
            header={'Reject Worksheet'}
            drawerRightClose
            onCloseDrawer={() => onCancelRejectDrawer()}
            headerStyle={{
              fontSize: '16px',
              fontWeight: 600,
              // color: 'common.black200',
              // textTransform: 'capitalize',
              textAlign: 'left',
            }}
            rootStyle={add_view_worksheet_style.drawerSx}
            closeStyle={{
              // color: 'common.black',
              height: '16px',
              width: '14px',
              mr: 0.8,
            }}
            childrenStyle={{ p: 1 }}
            footer={
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  onClick={() => onCancelRejectDrawer()}
                  disabled={rejectLoading}
                  buttonStyle={add_view_worksheet_style.cancelBtnSx}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => onRejectWorksheet()}
                  loading={rejectLoading}
                  buttonStyle={add_view_worksheet_style.applyBtnSx}
                  // disabled={reason?.length === 0 ? true : false}
                >
                  {'Reject'}
                </Button>
              </Box>
            }
          >
            <Box py={0.5} px={1} pb={1}>
              <Grid container spacing={2}>
                <Grid item xs={12} pb={2}>
                  <Label htmlFor="reason" isRequired>
                    {'Reason'}
                  </Label>
                  <Input
                    id="reason"
                    textFieldStyle={add_view_worksheet_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('reason', e.target.value);
                    }}
                    value={reason}
                    isMulti
                    fullWidth
                    rowMax={3}
                  />
                </Grid>
              </Grid>
            </Box>
          </Drawer>
        </Screenlayout>
      </Box>
    </Box>
  );
}
