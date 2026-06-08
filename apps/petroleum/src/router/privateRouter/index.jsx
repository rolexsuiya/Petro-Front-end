/* eslint-disable react/display-name */
import { petroleumRoutes } from '@petroleum/routes';
import { localStorageKeys, loginRoutes } from '@petroleum/utils/constants';
import { parseJwt } from '@petroleum/utils/helperFunctions';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function PrivateRouter(props) {
  const { children } = props;

  const navigate = useNavigate();
  const location = useLocation();

  const [showComponent, setShowComponent] = useState(false);

  useEffect(() => {
    // get the authToken from local storage
    const authToken = localStorage.getItem(localStorageKeys?.authToken);
    const authTempKey = localStorage.getItem(localStorageKeys?.authTempKey);

    if (
      (!authToken || authTempKey === 'true') &&
      !loginRoutes.some((route) => route === location?.pathname)
    ) {
      localStorage.clear();
      navigate(petroleumRoutes.login);
    }
    if (location.pathname === petroleumRoutes.onboarding) {
      localStorage.clear();
    }

    if (!authToken && location?.pathname === '/') {
      localStorage.clear();
      navigate(petroleumRoutes.login);
    }

    const data = parseJwt(authToken);

    if (authToken && authTempKey !== 'true') {
      // If expire date is lesser than current date & time clear the auth token in local storage and redirect to login page
      if (data?.exp && moment().unix() >= data?.exp) {
        localStorage.clear();
        navigate(petroleumRoutes.login);
      }
    }

    setShowComponent(true);
  }, [location]);

  if (showComponent) {
    return children;
  }
  return null;
}

export { PrivateRouter };
