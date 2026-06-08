/* eslint-disable no-unused-vars */
import { Box, IconButton, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useOnboarding } from '@petroleum/store';
import { Button, Input, Label } from '@petroleum/ui/atoms';
import { React, useEffect, useState } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { resetPassword_style } from './style';

export function ResetPasswordComponent() {
  const {
    user,
    setData,
    handleChange,
    loading,
    resetPassword,
    setPasswordValidate,
  } = useOnboarding();
  const { mobileNumber, password, confirmPassword, error } = user;

  // General hooks
  const navigate = useNavigate();
  const [showpassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const updateState = (key, value) => {
    handleChange(key, value);
  };

  const resetPasswordFnc = async () => {
    if (setPasswordValidate()) {
      const resCode = await resetPassword();
      if (resCode === 200) {
        navigate(petroleumRoutes?.login);
      }
    }
  };

  useEffect(() => {
    if (!mobileNumber) {
      navigate(petroleumRoutes.login);
    }
  }, [user]);

  useEffect(() => {
    if (password?.length > 0 || confirmPassword?.length > 0) {
      setData({
        ...user,
        password: '',
        confirmPassword: '',
        error: {
          password: '',
          confirmPassword: '',
        },
      });
    }
  }, []);
  return (
    <Box sx={{ backgroundColor: 'common.white' }}>
      <Box sx={resetPassword_style.paperSx}>
        <Box sx={{ display: 'grid', gap: 1 }}>
          <Typography variant="h6" sx={resetPassword_style.titleSx}>
            Reset Password
          </Typography>
          <Typography variant="body2" sx={resetPassword_style.subTitleSx}>
            Please provide a new password for your account
          </Typography>
        </Box>
        <Box sx={{ display: 'grid', gap: 2 }}>
          {/* New Password */}
          <Box sx={resetPassword_style.inputGroupSx}>
            <Label labelStyle={resetPassword_style.labelStyle} isRequired>
              New Password
            </Label>
            <Input
              type={showpassword ? 'text' : 'password'}
              errorMessage={error?.password}
              isError={error?.password?.length > 0}
              value={password}
              onChange={(e) => updateState('password', e.target.value)}
              endAdornment={
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={() => setShowPassword((prevState) => !prevState)}
                  edge="end"
                >
                  {password?.length > 0 ? (
                    <div>
                      {showpassword ? (
                        <MdVisibilityOff sx={resetPassword_style.eyeSx} />
                      ) : (
                        <MdVisibility sx={resetPassword_style.eyeSx} />
                      )}
                    </div>
                  ) : (
                    ''
                  )}
                </IconButton>
              }
            />
          </Box>
          {/* Confirm New Password */}
          <Box sx={resetPassword_style.inputGroupSx}>
            <Label labelStyle={resetPassword_style.labelStyle} isRequired>
              Confirm New password
            </Label>
            <Input
              type={showConfirmPassword ? 'text' : 'password'}
              isError={error?.confirmPassword?.length > 0}
              errorMessage={error?.confirmPassword}
              value={confirmPassword}
              onChange={(e) => updateState('confirmPassword', e.target.value)}
              endAdornment={
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={() =>
                    setShowConfirmPassword((prevState) => !prevState)
                  }
                  edge="end"
                >
                  {confirmPassword?.length > 0 ? (
                    <div>
                      {showConfirmPassword ? (
                        <MdVisibilityOff sx={resetPassword_style.eyeSx} />
                      ) : (
                        <MdVisibility sx={resetPassword_style.eyeSx} />
                      )}
                    </div>
                  ) : (
                    ''
                  )}
                </IconButton>
              }
            />
          </Box>
        </Box>
        <Box>
          <Button
            sx={{ mt: 3, textTransform: 'none' }}
            fullWidth
            onClick={() => resetPasswordFnc()}
            loading={loading}
          >
            Submit
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
