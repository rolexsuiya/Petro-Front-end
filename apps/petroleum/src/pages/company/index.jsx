import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useCompany } from '@petroleum/store/company';
import {
  Button,
  Input,
  Label,
  UploadCloseIcon,
  UploadIcon,
} from '@petroleum/ui/atoms';
import { Drawer } from '@petroleum/ui/atoms/drawer';
import { CompanyCardList } from '@petroleum/ui/components/companyCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { UploadCard } from '@petroleum/ui/components/uploadCard';
import {
  checkRolePermission,
  handleUploadFile,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { company_style } from './style';

export default function Company(props) {
  const { className = '', ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [changesMade, setChangesMade] = useState(false);

  const {
    companyState,
    getCompanyData,
    upsertLoading,
    clearEditCompanyData,
    updateCompanyData,
    isIamValidToSave,
    upsertCompany,
    updateCompayLogo,
    loading,
  } = useCompany();

  const {
    companyData,
    companyName,
    companyAddress,
    companyLogo,
    companyLogoDetail,
    error,
  } = companyState;

  // HANDLE COMPANY DATA CAHNGE
  const handleChange = (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updateCompanyData(key, value);
    if (edit) {
      setChangesMade(true);
    }
  };

  // ADD COMPANY DRAWER OPEN FUNCTION
  const addCompany = () => {
    setEdit(false);
    setDrawerOpen(true);
  };

  // EDIT COMPANY DRAWER OPEN FUNCTION
  const editClick = () => {
    setEdit(true);
    setDrawerOpen(true);
  };

  // CANCEL COMPANY UPSERT
  const onCancel = () => {
    setEdit(false);
    setDrawerOpen(false);
    clearEditCompanyData();
    setChangesMade(false);
  };

  // COMPANY UPSERT
  const onUpsertCompany = async () => {
    if (edit && !changesMade) {
      return toast.error('Make changes to update.');
    }
    const result = isIamValidToSave();
    if (result) {
      const resCode = await upsertCompany();
      if (resCode === 200) {
        onCancel();
        // GET COMPANY DATA
        getCompanyData(0, 10, '', false);
      }
    }
  };

  // UPLOAD COMPANY LOGO
  const handleUploadCompanyLogo = async (e) => {
    const [res] = await handleUploadFile(e.target.files);
    if (res?.message === 'Upload Successfully!') {
      updateCompayLogo(res?.downloadUrl, res);
    }
    if (edit) {
      setChangesMade(true);
    }
  };

  // COMPANY LOGO DELETE
  const logoDelete = () => {
    updateCompayLogo('', {});
    if (edit) {
      setChangesMade(true);
    }
  };

  const initialCall = async () => {
    await getCompanyData(0, 10, '', false);
  };

  // GET COMPANY DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={company_style.boxRootSx}>
        <Screenlayout
          title="Company"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addCompany}
          buttonRequired={
            checkRolePermission('superAdmin', authTokenData?.roles)
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(companyData) &&
            companyData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          {/* COMPANY LIST */}
          <CompanyCardList editClick={editClick} />

          {/* COMPANY ADD DRAWER */}
          <Drawer
            show={drawerOpen}
            header={edit ? 'Edit Company' : 'Add Company'}
            drawerRightClose
            onCloseDrawer={() => onCancel()}
            headerStyle={{
              fontSize: '16px',
              fontWeight: 600,
              textAlign: 'left',
            }}
            rootStyle={company_style.drawerSx}
            closeStyle={{
              height: '16px',
              width: '14px',
              mr: 0.8,
            }}
            height={'60vh'}
            childrenStyle={{ p: 1 }}
            footer={
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  onClick={() => onCancel()}
                  disabled={upsertLoading}
                  buttonStyle={company_style.cancelBtnSx}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => onUpsertCompany()}
                  loading={upsertLoading}
                  buttonStyle={company_style.applyBtnSx}
                >
                  {edit ? 'Update' : 'Save'}
                </Button>
              </Box>
            }
          >
            <Box py={0.5} px={1} pb={1.5}>
              <Grid item xs={12}>
                <Label htmlFor="companyLogo" isRequired>
                  {'Company Logo'}
                </Label>
                {companyLogo?.length === 0 && (
                  <Box sx={company_style.activeUploadFileSx}>
                    <Box component="label" sx={company_style.uploadIconSx}>
                      <UploadIcon />
                      <input
                        hidden
                        name="img"
                        accept="image/*"
                        type="file"
                        id="uplodebtnv"
                        onChange={handleUploadCompanyLogo}
                      />
                    </Box>
                    <Box>
                      <Typography sx={company_style.browseTextSx}>
                        Click to browse and upload
                      </Typography>
                    </Box>
                  </Box>
                )}
                {typeof companyLogoDetail === 'object' &&
                  !Array.isArray(companyLogoDetail) &&
                  companyLogoDetail !== null &&
                  Object.keys(companyLogoDetail).length > 0 && (
                    <Box mb={1}>
                      <UploadCard
                        key={1}
                        icon={<UploadCloseIcon />}
                        name={companyLogoDetail?.filename ?? ''}
                        fileSize={companyLogoDetail?.size ?? ''}
                        imageURL={companyLogoDetail?.downloadUrl ?? ''}
                        IconOnClick={logoDelete}
                      />
                    </Box>
                  )}
              </Grid>
              <Grid item xs={12}>
                <Label isRequired>Company Name</Label>
                <Input
                  id="companyName"
                  textFieldStyle={company_style.nameFieldSx}
                  onChange={(e) => {
                    handleChange('companyName', e.target.value, 50);
                  }}
                  isError={!!error?.companyName}
                  errorMessage={error?.companyName}
                  value={companyName}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12}>
                <Label isRequired>Company Address</Label>
                <Input
                  id="companyAddress"
                  multiline
                  textFieldStyle={company_style.nameFieldSx}
                  onChange={(e) => {
                    handleChange('companyAddress', e.target.value, 250);
                  }}
                  isError={!!error?.companyAddress}
                  errorMessage={error?.companyAddress}
                  value={companyAddress}
                  fullWidth
                />
              </Grid>
            </Box>
          </Drawer>
        </Screenlayout>
      </Box>
    </Box>
  );
}
