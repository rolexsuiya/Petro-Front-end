// 1. Imports - Refer coding_standard docs for the import order
import { Button } from '@atoms';
import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { PageNotFoundIllustration } from '../../atoms';
import { page_not_found_style } from './style';

function PageNotFound(props) {
  const { className = '', rootStyle = {}, ...rest } = props;

  const navigate = useNavigate();

  return (
    <Box
      sx={{ ...page_not_found_style.rootSx, ...rootStyle }}
      className={`${className}`}
      {...rest}
    >
      <Box>
        <Grid container>
          <Grid
            item
            xs={12}
            sm={12}
            md={12}
            display="flex"
            justifyContent="center"
          >
            <Box sx={page_not_found_style.imageBoxSx}>
              <PageNotFoundIllustration />
            </Box>
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={4}>
            <Grid container display="flex" justifyContent="center">
              <Grid
                item
                xs={12}
                sm={12}
                md={12}
                display="flex"
                justifyContent="center"
              >
                <Typography sx={page_not_found_style.headerTextSx}>
                  Page Not Found
                </Typography>
              </Grid>
              <Grid
                item
                xs={12}
                sm={12}
                md={12}
                lg={12}
                xl={12}
                display="flex"
                justifyContent="center"
                mt={1.8}
              >
                <Box sx={page_not_found_style.bodyContentSx}>
                  <Typography sx={page_not_found_style.bodyContentTextSx}>
                    Sorry, we can't find the page you're looking for. Please go
                    back.
                  </Typography>
                </Box>
              </Grid>
              <Grid
                item
                xs={12}
                sm={12}
                md={12}
                lg={12}
                xl={12}
                display="flex"
                justifyContent="center"
                mt={4}
              >
                <Box>
                  <Button
                    variant="contained"
                    buttonStyle={page_not_found_style.buttonSx}
                    onClick={() => navigate(petroleumRoutes?.dashboard)}
                  >
                    Go Home
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export { PageNotFound };

PageNotFound.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};
