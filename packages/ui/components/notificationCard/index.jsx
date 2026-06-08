import {
  Box,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import { Button, NotificationCardIcon } from '../../atoms';
import { notification_card_style } from './style';

export function NotificationCard(props) {
  const {
    className = '',
    rootStyle = {},
    contentMessage = '',
    notificationTime = '',
    url = '',
    redirectFnc = () => {},
    data = {},
    isRead = false,
    notificationDeleteFun,
    notificationUndoFun,
    ...rest
  } = props;

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseBackDrop = () => setAnchorEl(null);

  const handleClose = async (notificationId) => {
    setAnchorEl(null);
    const res = await notificationDeleteFun(notificationId);
    if (res?.code === 200) {
      toast((t) => (
        <span>
          {res?.message}

          <Button
            buttonStyle={{
              width: 'auto',
              p: 0,
              textTransform: 'none',
              mx: 0.5,
            }}
            onClick={async () => {
              await notificationUndoFun(notificationId);
              toast.dismiss(t?.id);
            }}
          >
            Undo
          </Button>
        </span>
      ));
    }
  };

  return (
    <Box
      sx={{
        ...notification_card_style.rootSx,
        ...rootStyle,
        backgroundColor: isRead === false ? 'primary.lighter' : '#FFFFFF',
        boxShadow: isRead === false ? '' : '0px 1px #dfe2e3',
      }}
      className={`${className}`}
      {...rest}
    >
      <Grid container>
        <Grid item xs={1.5}>
          <Box sx={notification_card_style.iconBackgroundSx}>
            <Box sx={{ pt: '6px', ml: '6px' }}>
              <NotificationCardIcon rootStyle={{ color: '#0E70EB' }} />
            </Box>
          </Box>
        </Grid>
        <Grid
          item
          xs={9}
          sx={{ cursor: 'pointer' }}
          onClick={() => redirectFnc(url, data)}
        >
          <Typography
            style={{
              fontWeight: isRead === false ? '600' : '100',
              fontSize: '12px',
            }}
          >
            {contentMessage}
          </Typography>
        </Grid>
        <Grid item xs={1.5} sm={1.5} md={1.5}>
          <Grid container justifyContent="end">
            <Grid item>
              <Typography
                variant="caption"
                color="text.disabled"
                style={{ fontWeight: isRead === false ? '600' : '100' }}
              >
                {notificationTime}
              </Typography>

              {isRead && (
                <>
                  <IconButton
                    aria-label="delete"
                    onClick={(event) => handleClick(event)}
                    disableFocusRipple
                    disableRipple
                  >
                    <BiDotsVerticalRounded />
                  </IconButton>
                  <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClick={() => handleCloseBackDrop()}
                  >
                    <MenuItem onClick={() => handleClose(data?.id)}>
                      Delete
                    </MenuItem>
                  </Menu>{' '}
                </>
              )}
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}

NotificationCard.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
  contentMessage: PropTypes.string,
  notificationTime: PropTypes.string,
  url: PropTypes.string,
  redirectFnc: PropTypes.func,
  data: PropTypes.object,
  isRead: PropTypes.bool,
};
