/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { DialogModal } from '@atoms/dialog';
import { ViewDocumentIcon } from '@atoms/icons';
import { Box, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { React, useState } from 'react';
import { uplaod_card_style } from './style';
import { TruncatedText } from '../truncateText';

export function UploadCard(props) {
  const {
    className,
    rootStyle,
    name = '',
    imageURL = '',
    fileSize = '',
    icon = {},
    IconOnClick = () => {},
    editIconStyle,
    showDelete = true,
    ...rest
  } = props;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [progress, ,] = useState(0);

  const DiaogBodyContent = (
    <>
      <Box sx={uplaod_card_style.adSx} pb={1}>
        <img key={1} style={{ objectFit: 'fill' }} src={imageURL} alt="" />
      </Box>
    </>
  );

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <Box sx={uplaod_card_style.rootSx} className={`${className}`} {...rest}>
      <Box sx={uplaod_card_style.outlinedBox}>
        <Grid container sx={{ alignItems: 'center', px: 0.3 }}>
          <Grid item xs={3} sm={2.5} md={2.5} p={1}>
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
              <Box sx={uplaod_card_style.ImageBoxSx}>
                <img
                  style={{ objectFit: 'fill' }}
                  src={imageURL}
                  alt=""
                  onClick={handleModalOpen}
                />

                <Box sx={uplaod_card_style.expandIconSx} alignSelf="center">
                  <Box onClick={handleModalOpen}>
                    <ViewDocumentIcon />
                  </Box>

                  <DialogModal
                    isDialogOpened={isModalOpen}
                    handleCloseDialog={handleClose}
                    title={name}
                    content={DiaogBodyContent}
                  />
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            xs={9}
            sm={9.5}
            md={9.5}
            // py={1.7}
            pl={1}
            display="flex"
            justifyContent="space-between"
          >
            <Grid container sx={{ rowGap: '10px' }}>
              <Grid item xs={12} alignSelf="start">
                <Grid container>
                  <Grid item xs={10}>
                    <TruncatedText
                      text={name ?? ''}
                      maxLength={30}
                      trucktextStyle={
                        showDelete
                          ? uplaod_card_style.name
                          : uplaod_card_style.namee
                      }
                    />
                  </Grid>
                  {showDelete && (
                    <Grid
                      item
                      xs={2}
                      display="flex"
                      justifyContent="end"
                      alignItems="center"
                    >
                      <Box
                        onClick={() => IconOnClick()}
                        sx={{
                          ...uplaod_card_style.editIconSx,
                          ...editIconStyle,
                        }}
                      >
                        <Box>{icon}</Box>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </Grid>

              <Grid item xs={12} alignSelf="end">
                <Grid container display="flex" justifyContent="space-between">
                  <Grid item display="flex" alignSelf="end">
                    <Typography fontSize="12px" color="text.hint">
                      {fileSize}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
UploadCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  name: PropTypes.string,
  fileSize: PropTypes.string,
  imageURL: PropTypes.string,
  icon: PropTypes.object,
  IconOnClick: PropTypes.func,
};
