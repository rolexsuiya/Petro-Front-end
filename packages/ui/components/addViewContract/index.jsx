import { Input } from '@atoms/input';
import { Label } from '@atoms/label';
import { Box, Grid, Typography } from '@mui/material';
import { useContract } from '@petroleum/store/contract';
import { handleUploadFile } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { Dropdown, UploadCloseIcon, UploadIcon } from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { UploadCard } from '../uploadCard';
import { add_view_contract_style } from './style';

export function AddViewContractComponent(props) {
  const {
    className = '',
    bloodGroupData,
    companyMasterData = [],
    isView = false,
    ...rest
  } = props;

  const { contractState, updateContractData, updateContractLogo } =
    useContract();

  const {
    companyContractId,
    companyId,
    contractStartDate,
    contractEndDate,
    adminUserCount,
    locationManagerUserCount,
    branchManagerUserCount,
    employeeUserCount,
    contractBasicAmount,
    contractTotalAmount,
    mouURL,
    mouURLDetail,
    error,
  } = contractState;

  // HANDLE CONTRACT DATA CAHNGE
  const handleChange = (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updateContractData(key, value);
  };

  // HANDLE MOU UPLOAD
  const handleUploadMOU = async (e) => {
    const [res] = await handleUploadFile(e.target.files);

    if (res?.message === 'Upload Successfully!') {
      updateContractLogo(res?.downloadUrl, res);
    }
  };

  // HANDLE DELETE MOU
  const logoDelete = () => {
    updateContractLogo('', {});
  };

  return (
    <Box
      sx={add_view_contract_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Grid container spacing={1.5}>
        {isView && (
          <Grid item xs={12}>
            <Label htmlFor="companyContractId">{'Contract Name'}</Label>
            <Input
              id="companyContractId"
              textFieldStyle={add_view_contract_style.nameFieldSx}
              value={companyContractId}
              fullWidth
              disabled
            />
          </Grid>
        )}
        <Grid item xs={12}>
          <Label isRequired={isView ? false : true}>Choose Company</Label>
          <Dropdown
            selectOption={companyMasterData}
            datatestid="companyId"
            value={companyId}
            onChange={(value) => {
              handleChange('companyId', value?.target?.value);
            }}
            isError={!!error?.companyId}
            helperText={error?.companyId}
            disabled={isView}
          />
        </Grid>

        <Grid item xs={12} sm={12} md={12}>
          <Label isRequired={isView ? false : true}>Contract Start Date</Label>
          <Box sx={add_view_contract_style.date}>
            <DateRangePicker
              dateFormat="dd-MM-yyyy"
              startDate={contractStartDate ?? ''}
              onChange={(value) => handleChange('contractStartDate', value)}
              minDate={new Date()}
              showYearDropdown
              showMonthDropdown
              readOnly={isView}
            />
            {!!error?.contractStartDate && (
              <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                {error?.contractStartDate}
              </Typography>
            )}
          </Box>
        </Grid>

        <Grid item xs={12} sm={12} md={12}>
          <Label isRequired={isView ? false : true}>Contract End Date</Label>
          <Box sx={add_view_contract_style.date}>
            <DateRangePicker
              dateFormat="dd-MM-yyyy"
              startDate={contractEndDate ?? ''}
              onChange={(value) => handleChange('contractEndDate', value)}
              minDate={new Date(contractStartDate)}
              showYearDropdown
              showMonthDropdown
              readOnly={isView}
            />
            {!!error?.contractEndDate && (
              <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                {error?.contractEndDate}
              </Typography>
            )}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Label htmlFor="adminUserCount" isRequired={isView ? false : true}>
            {'Admin User Count'}
          </Label>
          <Input
            id="adminUserCount"
            textFieldStyle={add_view_contract_style.nameFieldSx}
            onChange={(e) => {
              handleChange('adminUserCount', e.target.value, 3);
            }}
            isError={!!error?.adminUserCount}
            errorMessage={error?.adminUserCount}
            value={adminUserCount}
            fullWidth
            type="number"
            disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label
            htmlFor="locationManagerUserCount"
            isRequired={isView ? false : true}
          >
            {'Location Manager User Count'}
          </Label>
          <Input
            id="locationManagerUserCount"
            textFieldStyle={add_view_contract_style.nameFieldSx}
            onChange={(e) => {
              handleChange('locationManagerUserCount', e.target.value, 4);
            }}
            isError={!!error?.locationManagerUserCount}
            errorMessage={error?.locationManagerUserCount}
            value={locationManagerUserCount}
            fullWidth
            type="number"
            disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label
            htmlFor="branchManagerUserCount"
            isRequired={isView ? false : true}
          >
            {'Branch Manager User Count'}
          </Label>
          <Input
            id="branchManagerUserCount"
            textFieldStyle={add_view_contract_style.nameFieldSx}
            onChange={(e) => {
              handleChange('branchManagerUserCount', e.target.value, 5);
            }}
            isError={!!error?.branchManagerUserCount}
            errorMessage={error?.branchManagerUserCount}
            value={branchManagerUserCount}
            fullWidth
            type="number"
            disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label htmlFor="employeeUserCount" isRequired={isView ? false : true}>
            {'Employee User Count'}
          </Label>
          <Input
            id="employeeUserCount"
            textFieldStyle={add_view_contract_style.nameFieldSx}
            onChange={(e) => {
              handleChange('employeeUserCount', e.target.value, 6);
            }}
            isError={!!error?.employeeUserCount}
            errorMessage={error?.employeeUserCount}
            value={employeeUserCount}
            fullWidth
            type="number"
            disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label
            htmlFor="contractBasicAmount"
            isRequired={isView ? false : true}
          >
            {'Contract Basic Amount'}
          </Label>
          <Input
            id="contractBasicAmount"
            textFieldStyle={add_view_contract_style.nameFieldSx}
            onChange={(e) => {
              handleChange('contractBasicAmount', e.target.value, 7);
            }}
            isError={!!error?.contractBasicAmount}
            errorMessage={error?.contractBasicAmount}
            value={contractBasicAmount}
            fullWidth
            type="number"
            disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label htmlFor="contractTotalAmount">{'Contract Total Amount'}</Label>
          <Input
            id="contractTotalAmount"
            textFieldStyle={add_view_contract_style.nameFieldSx}
            onChange={(e) => {
              handleChange('contractTotalAmount', e.target.value, 7);
            }}
            isError={!!error?.contractTotalAmount}
            errorMessage={error?.contractTotalAmount}
            value={contractTotalAmount}
            fullWidth
            type="number"
            disabled
          />
        </Grid>

        <Grid item xs={12} py={1}>
          {mouURL?.length === 0 && !isView && (
            <>
              <Grid item xs={12}>
                <Label htmlFor="uploadMOU" isRequired={isView ? false : true}>
                  Memorandum of understanding (MOU)
                </Label>

                <Box sx={add_view_contract_style.activeUploadFileSx}>
                  <Box
                    component="label"
                    sx={add_view_contract_style.uploadIconSx}
                  >
                    <UploadIcon />
                    <input
                      hidden
                      name="img"
                      accept="image/*"
                      type="file"
                      id="uplodebtnv"
                      onChange={handleUploadMOU}
                    />
                  </Box>
                  <Box>
                    <Typography sx={add_view_contract_style.browseTextSx}>
                      Click to browse and upload
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              {!!error?.mouURL && (
                <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                  {error?.mouURL}
                </Typography>
              )}
            </>
          )}
          {typeof mouURLDetail === 'object' &&
            !Array.isArray(mouURLDetail) &&
            mouURLDetail !== null &&
            Object.keys(mouURLDetail).length > 0 && (
              <Box mb={1}>
                <Label htmlFor="uploadMOU" isRequired={isView ? false : true}>
                  Memorandum of understanding (MOU)
                </Label>
                <UploadCard
                  key={1}
                  icon={<UploadCloseIcon />}
                  name={mouURLDetail?.filename ?? ''}
                  fileSize={mouURLDetail?.size ?? ''}
                  imageURL={mouURLDetail?.downloadUrl ?? ''}
                  IconOnClick={logoDelete}
                  showDelete={isView ? false : true}
                />
              </Box>
            )}
        </Grid>
      </Grid>
    </Box>
  );
}

AddViewContractComponent.propTypes = {
  className: PropTypes.node,
  sx: PropTypes.object,
};
