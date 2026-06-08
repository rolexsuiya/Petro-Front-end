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
  LocationIcon,
  MobileIcon,
  WorksheetDateIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { credit_customer_list_card_style } from './style';

export function CreditCustomerListCard(props) {
  const {
    className,
    rootStyle,
    loading = false,
    customCSSBg = false,
    customCSSBgOverDue = false,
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
    dueDate = '',
    objectData = {},
    setEditData,
    roleWiswView,
    setStatusChangeData,
    setDeleteData,
    worksheetPage = false,
    roleWiseView = false,
    companyName = '',
    locationName = '',
    branchName = '',
    roleName = '',
    totalAmount = '',
    options = [],
    ...rest
  } = props;

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const DiaogBodyContent = (
    <>
      <Box sx={credit_customer_list_card_style.adSx}>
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

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleOnClose = () => {
    setAnchorEl(null);
  };

  const editClick = async (value, type) => {
    await setEditData(value, type);
    setAnchorEl(null);
  };

  const statusChangeClick = async (value, typeId) => {
    await setStatusChangeData(value, typeId);
    setAnchorEl(null);
  };

  return (
    <Box
      sx={credit_customer_list_card_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={credit_customer_list_card_style.outlinedBox}>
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
              <Box sx={credit_customer_list_card_style.ImageBoxSx}>
                <Avatar
                  variant="square"
                  src={imageURL}
                  sx={{ ...credit_customer_list_card_style.profilepicSx }}
                />

                {/* {imageURL?.length > 0 && (
                  <Box
                    sx={credit_customer_list_card_style.expandIconSx}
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
                )} */}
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
            // sx={{ cursor: 'pointer' }}
            // onClick={() => viewClick(objectData)}
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container>
                  <Grid item xs={options?.length > 0 ? 10 : 12}>
                    <Typography mb={0.5} fontSize="14px" fontWeight="600">
                      {name}
                    </Typography>
                  </Grid>

                  {options?.length > 0 && (
                    <Grid item xs={2} display="flex" justifyContent="end">
                      <Box sx={credit_customer_list_card_style.editIconSx}>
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
                            {options?.includes('Transaction') && (
                              <MenuItem
                                id="Transaction"
                                key="transaction"
                                onClick={() =>
                                  editClick(objectData?.id, 'transaction')
                                }
                                onClose={handleOnClose}
                              >
                                Transaction
                              </MenuItem>
                            )}

                            {options?.includes('Edit') && (
                              <MenuItem
                                id="Edit"
                                key="edit"
                                onClick={() =>
                                  editClick(objectData?.id, 'edit')
                                }
                                onClose={handleOnClose}
                              >
                                Edit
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
                            {options?.includes('Mark_as_active') && (
                              <MenuItem
                                id="Mark_as_active"
                                key="Mark_as_active"
                                onClick={() => statusChangeClick(objectData, 1)}
                                onClose={handleOnClose}
                              >
                                Mark as active
                              </MenuItem>
                            )}
                            {options?.includes('Mark_as_inactive') && (
                              <MenuItem
                                id="Mark_as_inactive"
                                key="Mark_as_inactive"
                                onClick={() => statusChangeClick(objectData, 2)}
                                onClose={handleOnClose}
                              >
                                Mark as inactive
                              </MenuItem>
                            )}
                            {options?.includes('Mark_as_suspected') && (
                              <MenuItem
                                id="Mark_as_suspected"
                                key="Mark_as_suspected"
                                onClick={() => statusChangeClick(objectData, 3)}
                                onClose={handleOnClose}
                              >
                                Mark as suspected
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
                        ) : descriptionIconName === 'creditLimit' ? (
                          <AmountIcon width={16} height={16} />
                        ) : descriptionIconName === 'mobile' ? (
                          <MobileIcon width={16} height={16} />
                        ) : descriptionIconName === 'dueDate' ? (
                          <WorksheetDateIcon width={16} height={16} />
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
                          ) : descriptionIconName === 'creditLimit' ? (
                            <AmountIcon width={16} height={16} />
                          ) : descriptionIconName === 'mobile' ? (
                            <MobileIcon width={16} height={16} />
                          ) : descriptionIconName === 'dueDate' ? (
                            <WorksheetDateIcon width={16} height={16} />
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
                            ) : secondDescriptionIconName === 'creditLimit' ? (
                              <AmountIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'mobile' ? (
                              <MobileIcon width={16} height={16} />
                            ) : secondDescriptionIconName === 'dueDate' ? (
                              <WorksheetDateIcon width={16} height={16} />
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
                            ) : thirdDescriptionIconName === 'creditLimit' ? (
                              <AmountIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'mobile' ? (
                              <MobileIcon width={16} height={16} />
                            ) : thirdDescriptionIconName === 'dueDate' ? (
                              <WorksheetDateIcon width={16} height={16} />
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
                          {fourthDescriptionIconName === 'dueIn' ? (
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
                                  customCSSBgOverDue
                                    ? { ...customCSSBgOverDue }
                                    : fourthDescription === 'Due today'
                                      ? {
                                          bgcolor: 'orangeTints.200',
                                          borderRadius: 2,
                                        }
                                      : {
                                          bgcolor: 'error.200',
                                          borderRadius: 2,
                                        }
                                }
                              >
                                <Typography
                                  fontSize={10}
                                  fontWeight={500}
                                  color={
                                    customCSSText
                                      ? customCSSText
                                      : fourthDescription === 'Due today'
                                        ? 'green.main'
                                        : 'error.main'
                                  }
                                >
                                  {fourthDescription}
                                </Typography>
                              </Box>
                            </Grid>
                          ) : (
                            <>
                              {fourthDescriptionIconName ? (
                                fourthDescriptionIconName === 'company' ? (
                                  <CompanyIcon width={16} height={16} />
                                ) : fourthDescriptionIconName === 'location' ? (
                                  <LocationIcon width={16} height={16} />
                                ) : fourthDescriptionIconName === 'branch' ? (
                                  <BranchIcon width={16} height={16} />
                                ) : fourthDescriptionIconName ===
                                  'creditLimit' ? (
                                  <AmountIcon width={16} height={16} />
                                ) : fourthDescriptionIconName === 'mobile' ? (
                                  <MobileIcon width={16} height={16} />
                                ) : fourthDescriptionIconName === 'dueDate' ? (
                                  <WorksheetDateIcon width={16} height={16} />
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
                            </>
                          )}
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

CreditCustomerListCard.propTypes = {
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
