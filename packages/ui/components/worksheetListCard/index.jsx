/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Avatar, Box, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { React, useState } from 'react';
import { CalenderColorIcon, ViewDocumentIcon } from '../../atoms';
import { DialogModal } from '../../atoms/dialog';
import {
  AddressIcon,
  AmountIcon,
  BranchIcon,
  CompanyIcon,
  FuelIcon,
  LocationIcon,
  MobileIcon,
  PinIcon,
  RoleIcon,
  WorksheetDateIcon,
  WorksheetTimeIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { worksheet_list_card_style } from './style';

export function WorksheetListCard(props) {
  const {
    className,
    rootStyle,
    loading = false,
    customCSSBg = false,
    customCSSText = false,
    name = '',
    description = '',
    descriptionIconName = '',
    secondDescription = '',
    secondDescriptionIconName = '',
    thirdDescription = '',
    thirdDescriptionIconName = '',
    fourthDescription = '',
    fourthDescriptionIconName = '',
    createdDate = '',
    updatedDate = '',
    imageURL = '',
    status = '',
    objectData = {},
    setEditData,
    setViewData,
    roleWiswView,
    setStatusChangeData,
    setDeleteData,
    worksheetPage = false,
    attendancePage = false,
    roleWiseView = false,
    companyName = '',
    locationName = '',
    branchName = '',
    roleName = '',
    totalAmount = '',
    ...rest
  } = props;

  const [isModalOpen, setIsModalOpen] = useState(false);

  const DiaogBodyContent = (
    <>
      <Box sx={worksheet_list_card_style.adSx}>
        <img
          key={imageURL}
          style={{ objectFit: 'fill' }}
          src={imageURL}
          alt=""
        />
      </Box>
    </>
  );

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const viewClick = async (value) => {
    await setViewData(value);
  };

  const roleWiseViewClick = async (value) => {
    await roleWiswView(value);
  };

  return (
    <Box
      sx={worksheet_list_card_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={worksheet_list_card_style.outlinedBox}>
        <Grid
          container
          justifyContent="space-between"
          display="flex"
          alignItems="center"
        >
          <Grid item display="flex" alignItems="center">
            {createdDate && (
              <Box display="flex" alignItems="center" sx={{ pt: 0.25, pl: 1 }}>
                <CalenderColorIcon rootStyle={{ color: 'text.hint' }} />
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontSize: '10px',
                    ml: 0.5,
                  }}
                >
                  {createdDate}
                </Typography>
              </Box>
            )}

            {updatedDate && (
              <Box display="flex" alignItems="center" pl={1}>
                <CalenderColorIcon rootStyle={{ color: 'text.hint' }} />
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontSize: '10px',
                    ml: 0.5,
                  }}
                >
                  {updatedDate}
                </Typography>
              </Box>
            )}
          </Grid>
          {status && status?.length > 0 && (
            <Grid
              item
              display="flex"
              alignItems="center"
              sx={{ pt: 0.25, pr: 0.25 }}
            >
              <Box
                px={1}
                py={0.4}
                sx={
                  customCSSBg
                    ? { ...customCSSBg }
                    : status === 'Active'
                      ? { bgcolor: 'teal.50', borderRadius: 1 }
                      : { bgcolor: 'error.background', borderRadius: 1 }
                }
              >
                <Typography
                  fontSize={10}
                  fontWeight={500}
                  color={
                    customCSSText
                      ? customCSSText
                      : status === 'Active'
                        ? 'green.main'
                        : 'error.main'
                  }
                >
                  {status}
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
        <Grid container>
          <Grid
            item
            xs={3}
            sm={2.5}
            md={2.5}
            p={1}
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <Box
              sx={{
                width: '66px',
                backgroundColor: 'common.white',
                color: 'common.black',
                transition:
                  ' box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
                borderRadius: '4px',
                border: '1px solid',
                borderColor: 'divider',
                overflow: 'hidden',
              }}
            >
              <Box sx={worksheet_list_card_style.ImageBoxSx}>
                <Avatar
                  variant="square"
                  src={imageURL}
                  sx={{ ...worksheet_list_card_style.profilepicSx }}
                />

                {imageURL?.length > 0 && (
                  <Box
                    sx={worksheet_list_card_style.expandIconSx}
                    alignSelf="center"
                  >
                    <Box>
                      <Box onClick={() => handleModalOpen()}>
                        <ViewDocumentIcon />
                      </Box>
                    </Box>

                    <DialogModal
                      isDialogOpened={isModalOpen}
                      handleCloseDialog={handleClose}
                      title={name}
                      content={DiaogBodyContent}
                    />
                  </Box>
                )}
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            xs={9}
            sm={9.5}
            md={9.5}
            py={1}
            pl={0.2}
            display="flex"
            justifyContent="space-between"
            sx={{ cursor: worksheetPage ? 'pointer' : 'auto' }}
            onClick={() => (worksheetPage ? viewClick(objectData) : null)}
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container>
                  <Grid
                    item
                    xs={
                      attendancePage && roleWiseView
                        ? 8
                        : attendancePage && !roleWiseView
                          ? 10
                          : 12
                    }
                  >
                    <Typography mb={0.5} fontSize="14px" fontWeight="600">
                      {name}
                    </Typography>
                  </Grid>

                  {roleWiseView && (
                    <Grid item xs={2} display="flex" justifyContent="center">
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          background: '#EBF6FF',
                          borderRadius: '12px',
                          padding: '4px 10px',
                          mr: 1,
                          cursor: 'pointer',
                        }}
                        onClick={() => roleWiseViewClick(objectData)}
                      >
                        <Typography
                          sx={{
                            ...worksheet_list_card_style.insightsTextSxx,
                          }}
                        >
                          Role
                        </Typography>

                        {/* <RightArrowIcon /> */}
                      </Box>
                    </Grid>
                  )}
                  {attendancePage && (
                    <Grid item xs={2} display="flex" justifyContent="center">
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          background: '#EBF6FF',
                          borderRadius: '12px',
                          padding: '4px 10px',
                          mr: 1,
                          cursor: 'pointer',
                        }}
                        onClick={() => viewClick(objectData)}
                      >
                        <Typography
                          sx={{
                            ...worksheet_list_card_style.insightsTextSxx,
                          }}
                        >
                          View
                        </Typography>

                        {/* <RightArrowIcon /> */}
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </Grid>

              <Grid item xs={12} alignSelf="end">
                <Grid
                  container
                  display="flex"
                  justifyContent="space-between"
                  alignItems="end"
                >
                  {!secondDescription ? (
                    <Grid
                      item
                      display="flex"
                      mb={1}
                      xs={12}
                      alignItems={'center'}
                    >
                      {descriptionIconName ? (
                        descriptionIconName === 'company' ? (
                          <CompanyIcon width={16} height={16} />
                        ) : descriptionIconName === 'location' ? (
                          <LocationIcon width={16} height={16} />
                        ) : descriptionIconName === 'branch' ? (
                          <BranchIcon width={16} height={16} />
                        ) : descriptionIconName === 'address' ? (
                          <PinIcon width={16} height={16} />
                        ) : descriptionIconName === 'amount' ? (
                          <AmountIcon width={16} height={16} />
                        ) : descriptionIconName === 'mobile' ? (
                          <MobileIcon width={16} height={16} />
                        ) : descriptionIconName === 'role' ? (
                          <RoleIcon width={16} height={16} />
                        ) : descriptionIconName === 'pumpType' ? (
                          <FuelIcon width={16} height={16} />
                        ) : descriptionIconName === 'worksheetDate' ? (
                          <WorksheetDateIcon width={16} height={16} />
                        ) : descriptionIconName === 'worksheetTime' ? (
                          <WorksheetTimeIcon width={16} height={16} />
                        ) : (
                          <></>
                        )
                      ) : (
                        <></>
                      )}
                      <TruncatedText
                        text={description ?? ''}
                        maxLength={36}
                        trucktextStyle={{
                          pl: descriptionIconName === 'mobile' ? 0 : 0.5,
                          fontSize: '12px',
                          color: 'text.hint',
                          whiteSpace: 'nowrap',
                        }}
                      />
                    </Grid>
                  ) : (
                    <>
                      <Grid
                        item
                        display="flex"
                        mb={1}
                        xs={7}
                        alignItems={'center'}
                      >
                        {descriptionIconName ? (
                          descriptionIconName === 'company' ? (
                            <CompanyIcon width={16} height={16} />
                          ) : descriptionIconName === 'location' ? (
                            <LocationIcon width={16} height={16} />
                          ) : descriptionIconName === 'branch' ? (
                            <BranchIcon width={16} height={16} />
                          ) : descriptionIconName === 'address' ? (
                            <PinIcon width={16} height={16} />
                          ) : descriptionIconName === 'amount' ? (
                            <AmountIcon width={16} height={16} />
                          ) : descriptionIconName === 'mobile' ? (
                            <MobileIcon width={16} height={16} />
                          ) : descriptionIconName === 'role' ? (
                            <RoleIcon width={16} height={16} />
                          ) : descriptionIconName === 'pumpType' ? (
                            <FuelIcon width={16} height={16} />
                          ) : descriptionIconName === 'worksheetDate' ? (
                            <WorksheetDateIcon width={16} height={16} />
                          ) : descriptionIconName === 'worksheetTime' ? (
                            <WorksheetTimeIcon width={16} height={16} />
                          ) : (
                            <></>
                          )
                        ) : (
                          <></>
                        )}
                        <TruncatedText
                          text={description ?? ''}
                          maxLength={20}
                          trucktextStyle={{
                            pl: descriptionIconName === 'mobile' ? 0 : 0.5,
                            fontSize: '12px',
                            color: 'text.hint',
                            whiteSpace: 'nowrap',
                          }}
                        />
                      </Grid>
                      {secondDescription && (
                        <Grid
                          item
                          display="flex"
                          mb={1}
                          xs={5}
                          alignItems={'center'}
                        >
                          {secondDescriptionIconName ? (
                            secondDescriptionIconName === 'company' ? (
                              <CompanyIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'location' ? (
                              <LocationIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'branch' ? (
                              <BranchIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'address' ? (
                              <PinIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'amount' ? (
                              <AmountIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'mobile' ? (
                              <MobileIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'role' ? (
                              <RoleIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'pumpType' ? (
                              <FuelIcon width={16} height={16} />
                            ) : secondDescriptionIconName ===
                              'worksheetDate' ? (
                              <WorksheetDateIcon width={16} height={16} />
                            ) : secondDescriptionIconName ===
                              'worksheetTime' ? (
                              <WorksheetTimeIcon width={16} height={16} />
                            ) : (
                              <></>
                            )
                          ) : (
                            <></>
                          )}
                          <TruncatedText
                            text={secondDescription ?? ''}
                            maxLength={12}
                            trucktextStyle={{
                              pl:
                                secondDescriptionIconName === 'mobile'
                                  ? 0
                                  : 0.5,
                              fontSize: '12px',
                              color: 'text.hint',
                              whiteSpace: 'nowrap',
                            }}
                          />
                        </Grid>
                      )}

                      {thirdDescription && (
                        <Grid
                          item
                          display="flex"
                          mb={1}
                          xs={!fourthDescription ? 12 : 7}
                          alignItems={'center'}
                        >
                          {thirdDescriptionIconName ? (
                            thirdDescriptionIconName === 'company' ? (
                              <CompanyIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'location' ? (
                              <LocationIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'branch' ? (
                              <BranchIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'address' ? (
                              <PinIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'amount' ? (
                              <AmountIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'mobile' ? (
                              <MobileIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'role' ? (
                              <RoleIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'pumpType' ? (
                              <FuelIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'worksheetDate' ? (
                              <WorksheetDateIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'worksheetTime' ? (
                              <WorksheetTimeIcon width={16} height={16} />
                            ) : (
                              <></>
                            )
                          ) : (
                            <></>
                          )}
                          <TruncatedText
                            text={thirdDescription ?? ''}
                            maxLength={!fourthDescription ? 36 : 20}
                            trucktextStyle={{
                              pl:
                                thirdDescriptionIconName === 'mobile' ? 0 : 0.5,
                              fontSize: '12px',
                              color: 'text.hint',
                              whiteSpace: 'nowrap',
                            }}
                          />
                        </Grid>
                      )}
                      {fourthDescription && (
                        <Grid
                          item
                          display="flex"
                          mb={1}
                          xs={5}
                          alignItems={'center'}
                        >
                          {fourthDescriptionIconName ? (
                            fourthDescriptionIconName === 'company' ? (
                              <CompanyIcon width={16} height={16} />
                            ) : fourthDescriptionIconName === 'location' ? (
                              <LocationIcon width={16} height={16} />
                            ) : fourthDescriptionIconName === 'branch' ? (
                              <BranchIcon width={16} height={16} />
                            ) : fourthDescriptionIconName === 'address' ? (
                              <PinIcon width={16} height={16} />
                            ) : fourthDescriptionIconName === 'amount' ? (
                              <AmountIcon width={16} height={16} />
                            ) : fourthDescriptionIconName === 'mobile' ? (
                              <MobileIcon width={16} height={16} />
                            ) : fourthDescriptionIconName === 'role' ? (
                              <RoleIcon width={16} height={16} />
                            ) : fourthDescriptionIconName === 'pumpType' ? (
                              <FuelIcon width={16} height={16} />
                            ) : fourthDescriptionIconName ===
                              'worksheetDate' ? (
                              <WorksheetDateIcon width={16} height={16} />
                            ) : fourthDescriptionIconName ===
                              'worksheetTime' ? (
                              <WorksheetTimeIcon width={16} height={16} />
                            ) : (
                              <></>
                            )
                          ) : (
                            <></>
                          )}
                          <TruncatedText
                            text={fourthDescription ?? ''}
                            maxLength={12}
                            trucktextStyle={{
                              pl:
                                fourthDescriptionIconName === 'mobile'
                                  ? 0
                                  : 0.5,
                              fontSize: '12px',
                              color: 'text.hint',
                              whiteSpace: 'nowrap',
                            }}
                          />
                        </Grid>
                      )}
                    </>
                  )}
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

WorksheetListCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  name: PropTypes.string,
  description: PropTypes.string,
  descriptionIconName: PropTypes.string,
  secondDescription: PropTypes.string,
  secondDescriptionIconName: PropTypes.string,
  thirdDescription: PropTypes.string,
  thirdDescriptionIconName: PropTypes.string,
  fourthDescription: PropTypes.string,
  fourthDescriptionIconName: PropTypes.string,
  createdDate: PropTypes.string,
  updatedDate: PropTypes.string,
  objectData: PropTypes.object,
};
