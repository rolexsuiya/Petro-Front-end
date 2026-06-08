/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Avatar, Box, Grid, IconButton, Typography } from '@mui/material';
import Fade from '@mui/material/Fade';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PropTypes from 'prop-types';
import { React, useState } from 'react';
import {
  CalenderColorIcon,
  ThreeDotsMenuIcon,
  ViewDocumentIcon,
} from '../../atoms';
import { DialogModal } from '../../atoms/dialog';
import {
  AmountIcon,
  BranchIcon,
  CompanyIcon,
  FuelIcon,
  LocationIcon,
  MobileIcon,
  PinIcon,
  RoleIcon,
  WorksheetTimeIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { list_card_style } from './style';

export function ListCard(props) {
  const {
    className,
    rootStyle,
    customCSSBg = false,
    customCSSText = false,
    name = '',
    workingHours = '',
    collectedAmount = '',
    collectedAmountData = false,
    description = '',
    descriptionIconName = '',
    secondDescription = '',
    secondDescriptionIconName = '',
    thirdDescription = '',
    thirdDescriptionIconName = '',
    fourthDescription = '',
    fourthDescriptionIconName = '',
    createdDate = '',
    updatedAt = '',
    imageURL = '',
    viewImage = true,
    deleteFunction = () => {},
    status = '',
    objectData = {},
    setEditData,
    setViewData,
    setStatusChangeData,
    setDeleteData,
    options = [],
    userProfileCard = false,
    showImage = true,
    ...rest
  } = props;

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const DiaogBodyContent = (
    <>
      <Box sx={list_card_style.adSx}>
        <img
          key={imageURL}
          style={{ objectFit: 'fill' }}
          src={imageURL}
          alt=""
        />
      </Box>
    </>
  );

  const openPopUp = async (value) => {
    await setDeleteData(value);
    setAnchorEl(null);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleOnClose = () => {
    setAnchorEl(null);
  };

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const editClick = async (value) => {
    await setEditData(value);
    setAnchorEl(null);
  };

  const viewClick = async (value) => {
    await setViewData(value);
    setAnchorEl(null);
  };

  const statusChangeClick = async (value) => {
    await setStatusChangeData(value);
    setAnchorEl(null);
  };

  return (
    <Box sx={list_card_style.rootSx} className={`${className}`} {...rest}>
      <Box sx={list_card_style.outlinedBox}>
        <Grid
          container
          justifyContent="space-between"
          display="flex"
          alignItems="center"
        >
          <Grid item display="flex" alignItems="center">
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

            {updatedAt && (
              <Box display="flex" alignItems="center" pl={1}>
                <CalenderColorIcon rootStyle={{ color: 'text.hint' }} />
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontSize: '10px',
                    ml: 0.5,
                  }}
                >
                  {updatedAt}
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
          {showImage && (
            <Grid
              item
              xs={3}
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
                <Box sx={list_card_style.ImageBoxSx}>
                  <Avatar
                    variant="square"
                    src={imageURL}
                    sx={{ ...list_card_style.profilepicSx }}
                  />

                  {viewImage && imageURL?.length > 0 ? (
                    <Box sx={list_card_style.expandIconSx} alignSelf="center">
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
                  ) : (
                    <></>
                  )}
                </Box>
              </Box>
            </Grid>
          )}
          <Grid
            item
            xs={showImage ? 9 : 12}
            pb={1}
            pt={showImage ? 1 : 0}
            pl={showImage ? 0.2 : 1}
            display="flex"
            justifyContent="space-between"
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container alignItems={'center'} display={'flex'} my={0.5}>
                  <Grid
                    item
                    xs={
                      options?.length > 0
                        ? 10
                        : userProfileCard && collectedAmountData
                          ? 4
                          : userProfileCard && !collectedAmountData
                            ? 8
                            : 12
                    }
                    alignItems={'center'}
                  >
                    <TruncatedText
                      text={name ?? ''}
                      maxLength={
                        options?.length > 0
                          ? 25
                          : userProfileCard && collectedAmountData
                            ? 11
                            : userProfileCard && !collectedAmountData
                              ? 20
                              : 30
                      }
                      trucktextStyle={{
                        pl: showImage ? 0.5 : 0.25,
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'text.primary',
                        whiteSpace: 'nowrap',
                      }}
                    />
                  </Grid>
                  {userProfileCard && (
                    <>
                      <Grid item xs={4} display={'flex'} alignItems={'center'}>
                        <WorksheetTimeIcon width={16} height={16} />

                        <TruncatedText
                          text={workingHours ?? ''}
                          maxLength={10}
                          trucktextStyle={{
                            pl: 0.5,
                            fontSize: '12px',
                            color: 'text.primary',
                            whiteSpace: 'nowrap',
                          }}
                        />
                      </Grid>
                      {collectedAmountData && (
                        <Grid
                          item
                          xs={4}
                          display={'flex'}
                          alignItems={'center'}
                        >
                          <AmountIcon width={16} height={16} />

                          <TruncatedText
                            text={collectedAmount ?? ''}
                            maxLength={10}
                            trucktextStyle={{
                              pl: 0.5,
                              fontSize: '12px',
                              color: 'text.primary',
                              whiteSpace: 'nowrap',
                            }}
                          />
                        </Grid>
                      )}
                    </>
                  )}
                  {options?.length > 0 && (
                    <Grid item xs={2} display="flex" justifyContent="end">
                      <Box sx={list_card_style.editIconSx}>
                        <Box>
                          {' '}
                          <IconButton
                            disableRipple
                            onClick={(e) => handleClick(e)}
                            size="small"
                            sx={{ ml: 2, padding: '10px' }}
                            aria-controls={open ? 'fade-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                          >
                            <ThreeDotsMenuIcon id="more" />
                          </IconButton>
                          <Menu
                            id="fade-menu"
                            MenuListProps={{
                              'aria-labelledby': 'fade-button',
                            }}
                            PaperProps={{
                              elevation: 0,
                              sx: {
                                overflow: 'visible',
                                filter:
                                  'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                mt: 1.5,
                                '& .MuiAvatar-root': {
                                  width: 32,
                                  height: 32,
                                  ml: -0.5,
                                  mr: 1,
                                },
                                '&:before': {
                                  content: '""',
                                  display: 'block',
                                  position: 'absolute',
                                  top: 0,
                                  right: 14,
                                  width: 10,
                                  height: 10,
                                  bgcolor: 'background.paper',
                                  transform: 'translateY(-50%) rotate(45deg)',
                                  zIndex: 0,
                                },
                              },
                            }}
                            transformOrigin={{
                              horizontal: 'right',
                              vertical: 'top',
                            }}
                            anchorOrigin={{
                              horizontal: 'right',
                              vertical: 'bottom',
                            }}
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleOnClose}
                            TransitionComponent={Fade}
                          >
                            {options?.includes('Edit') && (
                              <MenuItem
                                id="Edit"
                                key="edit"
                                onClick={() => editClick(objectData)}
                                onClose={handleOnClose}
                              >
                                Edit
                              </MenuItem>
                            )}
                            {options?.includes('View') && (
                              <MenuItem
                                id="View"
                                key="View"
                                onClick={() => viewClick(objectData)}
                                onClose={handleOnClose}
                              >
                                View
                              </MenuItem>
                            )}
                            {options?.includes('Status_update') && (
                              <MenuItem
                                id="Status_update"
                                key="Status_update"
                                onClick={() => statusChangeClick(objectData)}
                                onClose={handleOnClose}
                              >
                                {status === 'Active'
                                  ? 'Mark as inactive'
                                  : 'Mark as active'}
                              </MenuItem>
                            )}
                            {options?.includes('Delete') && (
                              <MenuItem
                                id="delete"
                                key="Delete"
                                onClick={() => openPopUp(objectData)}
                              >
                                Delete
                              </MenuItem>
                            )}
                          </Menu>
                        </Box>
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
                        xs={6}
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
                          ) : (
                            <></>
                          )
                        ) : (
                          <></>
                        )}
                        <TruncatedText
                          text={description ?? ''}
                          maxLength={15}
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
                          xs={6}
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
                            ) : (
                              <></>
                            )
                          ) : (
                            <></>
                          )}
                          <TruncatedText
                            text={secondDescription ?? ''}
                            maxLength={15}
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
                          xs={!fourthDescription ? 12 : 6}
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
                            ) : (
                              <></>
                            )
                          ) : (
                            <></>
                          )}
                          <TruncatedText
                            text={thirdDescription ?? ''}
                            maxLength={!fourthDescription ? 36 : 15}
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
                          xs={6}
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
                            ) : (
                              <></>
                            )
                          ) : (
                            <></>
                          )}
                          <TruncatedText
                            text={fourthDescription ?? ''}
                            maxLength={15}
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

ListCard.propTypes = {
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
  handleEdit: PropTypes.func,
  handleDelete: PropTypes.func,
  objectData: PropTypes.object,
  deleteFunction: PropTypes.func,
};
