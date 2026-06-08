/* eslint-disable no-unused-vars */
/* eslint-disable no-restricted-globals */
import { Box, Modal, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import React from 'react';
import { Button, DeleteIcon } from '../../atoms';
import { notificationPopup_style } from './style';

export function DeleteNotificationPopup(props) {
  const {
    notifyBtnStyle = {},
    notifyBtnsStyle = {},
    totalBoxStyle = {},
    subTitleStyle = {},
    notifyBtnStyletwo = {},
    subTitle = '',
    subChildren,
    title = '',
    open = false,
    icons,
    setOpen,
    className = '',
    loading = false,
    acceptButtonName = '',
    declineButtonName = '',
    onAccpet,
    onDecline,
    icon = <DeleteIcon />,
    ...rest
  } = props;

  return (
    <Modal
      open={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={notificationPopup_style.totalModalSx}>
        <Box className={`${className}`} {...rest}>
          <Box sx={{ ...notificationPopup_style.totalBoxSx, ...totalBoxStyle }}>
            <Box pt={1}>{icon}</Box>

            {title && (
              <Typography
                sx={{ ...notificationPopup_style.titleSx, ...subTitleStyle }}
              >
                {title}
              </Typography>
            )}
            {subTitle && (
              <Typography
                sx={{ ...notificationPopup_style.subTitleSx, ...subTitleStyle }}
              >
                {subTitle}
              </Typography>
            )}
            {subChildren}

            <Box sx={notificationPopup_style.totalBtnSx}>
              <Button
                buttonStyle={{
                  ...notificationPopup_style.notifyBtnSx,
                  ...notificationPopup_style.buttonSx,
                }}
                onClick={onDecline}
                disabled={loading}
              >
                {declineButtonName}
              </Button>

              <Button
                buttonStyle={{
                  ...notificationPopup_style.notifyBtnSx,
                  ...notificationPopup_style.applyBtnSx,
                }}
                onClick={onAccpet}
                loading={loading}
              >
                {acceptButtonName}
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}
DeleteNotificationPopup.propTypes = {
  notifyBtnStyle: PropTypes.object,
  open: PropTypes.bool,
  totalBoxStyle: PropTypes.object,
  onDecline: PropTypes.func,
  onAccpet: PropTypes.func,
  subTitle: PropTypes.string,
  className: PropTypes.string,
  acceptButtonName: PropTypes.string,
  declineButtonName: PropTypes.string,
  icon: PropTypes.bool,
  notifyBtnStyletwo: PropTypes.object,
};
