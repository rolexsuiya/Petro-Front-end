import ErrorBoundary from '@pages/errorBoundary';
import Login from '@pages/login';
import { petroleumRoutes } from '@petroleum/routes';
import { Animate } from '@petroleum/ui/atoms/animate';
import { PageNotFound } from '@petroleum/ui/components';
import { RootLayout } from '@petroleum/ui/components/rootLayout/';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AdminUser from '../pages/adminUser';
import AddEditAdminUser from '../pages/adminUser/edit';
import Attendance from '../pages/attendance';
import Branch from '../pages/branch';
import BranchManagerUser from '../pages/branchManagerUser';
import AddEditBranchManagerUser from '../pages/branchManagerUser/edit';
import Company from '../pages/company';
import Contract from '../pages/contract';
import AddViewContract from '../pages/contract/edit';
import CreditCustomer from '../pages/creditCustomer';
import AddEditCreditCustomer from '../pages/creditCustomer/edit';
import CreditTransaction from '../pages/creditTransaction';
import AddViewCreditTransaction from '../pages/creditTransaction/edit';
import EmployeeAttendance from '../pages/employeeAttendance';
import EmployeeUser from '../pages/employeeUser';
import AddEditEmployeeUser from '../pages/employeeUser/edit';
import ForgotPassword from '../pages/forgotpassword';
import FuelStock from '../pages/fuelStock';
import FuelStockHistory from '../pages/fuelStockHistory';
import Home from '../pages/home';
import Location from '../pages/location';
import LocationManagerUser from '../pages/locationManagerUser';
import AddEditLocationManagerUser from '../pages/locationManagerUser/edit';
import Notification from '../pages/notification';
import Onboarding from '../pages/onboarding';
import OtpSplash from '../pages/otpSplash';
import OtpVerification from '../pages/otpverification';
import Price from '../pages/price';
import PriceAudit from '../pages/priceAudit';
import ProfileView from '../pages/profile';
import EditProfile from '../pages/profile/edit';
import Pump from '../pages/pump';
import ResetPassword from '../pages/resetpassword';
import Worksheet from '../pages/worksheet';
import AddViewWorksheet from '../pages/worksheet/edit';
import { PrivateRouter } from './privateRouter';

const pathSlicer = (path, sliceStart = 1) => path.slice(sliceStart);

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <PrivateRouter>
        <RootLayout />
      </PrivateRouter>
    ),
    errorElement: <ErrorBoundary />,
    children: [
      // LOGIN
      {
        path: pathSlicer(petroleumRoutes?.login),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.login)} show>
            <Login />
          </Animate>
        ),
      },
      // ONBOARDING
      {
        path: pathSlicer(petroleumRoutes?.onboarding),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.onboarding)} show>
            <Onboarding />
          </Animate>
        ),
      },
      // FORGOT PASSWORD
      {
        path: pathSlicer(petroleumRoutes?.forgotPassword),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.forgotPassword)} show>
            <ForgotPassword />
          </Animate>
        ),
      },
      // OTP VERIFICATION
      {
        path: pathSlicer(petroleumRoutes?.otp),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.otp)} show>
            <OtpVerification />
          </Animate>
        ),
      },
      // OTP SPLASH SCREEN
      {
        path: pathSlicer(petroleumRoutes?.otpSplash),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.otpSplash)} show>
            <OtpSplash />
          </Animate>
        ),
      },
      // RESET PASSWORD
      {
        path: pathSlicer(petroleumRoutes?.resetPassword),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.resetPassword)} show>
            <ResetPassword />
          </Animate>
        ),
      },
      // HOME
      {
        path: pathSlicer(petroleumRoutes?.home),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.home)} show>
            <Home />
          </Animate>
        ),
      },

      // VIEW PROFILE
      {
        path: pathSlicer(petroleumRoutes?.profileView),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.profileView)} show>
            <ProfileView />
          </Animate>
        ),
      },
      // EDIT PROFILE
      {
        path: pathSlicer(petroleumRoutes?.editProfile),
        element: (
          <Animate show>
            <EditProfile />
          </Animate>
        ),
      },
      // COMPANY LIST
      {
        path: pathSlicer(petroleumRoutes?.company),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.company)} show>
            <Company />
          </Animate>
        ),
      },
      // CONTRACT LIST
      {
        path: pathSlicer(petroleumRoutes?.contract),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.contract)} show>
            <Contract />
          </Animate>
        ),
      },

      // ADD CONTRACT
      {
        path: pathSlicer(petroleumRoutes?.addContract),
        element: (
          <Animate show>
            <AddViewContract />
          </Animate>
        ),
      },
      // VIEW CONTRACT
      {
        path: pathSlicer(petroleumRoutes?.viewContract),
        element: (
          <Animate show>
            <AddViewContract />
          </Animate>
        ),
      },

      // ADMIN USER LIST
      {
        path: pathSlicer(petroleumRoutes?.adminUser),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.adminUser)} show>
            <AdminUser />
          </Animate>
        ),
      },

      // ADD ADMIN USER
      {
        path: pathSlicer(petroleumRoutes?.addAdminUser),
        element: (
          <Animate show>
            <AddEditAdminUser />
          </Animate>
        ),
      },
      // EDIT ADMIN USER
      {
        path: pathSlicer(petroleumRoutes?.editAdminUser),
        element: (
          <Animate show>
            <AddEditAdminUser />
          </Animate>
        ),
      },

      // LOCATION LIST
      {
        path: pathSlicer(petroleumRoutes?.location),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.location)} show>
            <Location />
          </Animate>
        ),
      },

      // LOCATION MANAGER USER LIST
      {
        path: pathSlicer(petroleumRoutes?.locationManagerUser),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.locationManagerUser)} show>
            <LocationManagerUser />
          </Animate>
        ),
      },

      // ADD LOCATION MANAGER USER
      {
        path: pathSlicer(petroleumRoutes?.addLocationManagerUser),
        element: (
          <Animate show>
            <AddEditLocationManagerUser />
          </Animate>
        ),
      },
      // EDIT LOCATION MANAGER USER
      {
        path: pathSlicer(petroleumRoutes?.editLocationManagerUser),
        element: (
          <Animate show>
            <AddEditLocationManagerUser />
          </Animate>
        ),
      },

      // BRANCH LIST
      {
        path: pathSlicer(petroleumRoutes?.branch),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.branch)} show>
            <Branch />
          </Animate>
        ),
      },

      // BRANCH MANAGER USER LIST
      {
        path: pathSlicer(petroleumRoutes?.branchManagerUser),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.branchManagerUser)} show>
            <BranchManagerUser />
          </Animate>
        ),
      },

      // ADD BRANCH MANAGER USER
      {
        path: pathSlicer(petroleumRoutes?.addBranchManagerUser),
        element: (
          <Animate show>
            <AddEditBranchManagerUser />
          </Animate>
        ),
      },
      // EDIT BRANCH MANAGER USER
      {
        path: pathSlicer(petroleumRoutes?.editBranchManagerUser),
        element: (
          <Animate show>
            <AddEditBranchManagerUser />
          </Animate>
        ),
      },

      // EMPLOYEE USER LIST
      {
        path: pathSlicer(petroleumRoutes?.employeeUser),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.employeeUser)} show>
            <EmployeeUser />
          </Animate>
        ),
      },

      // ADD EMPLOYEE USER
      {
        path: pathSlicer(petroleumRoutes?.addEmployeeUser),
        element: (
          <Animate show>
            <AddEditEmployeeUser />
          </Animate>
        ),
      },
      // EDIT EMPLOYEE USER
      {
        path: pathSlicer(petroleumRoutes?.editEmployeeUser),
        element: (
          <Animate show>
            <AddEditEmployeeUser />
          </Animate>
        ),
      },

      // PUMP LIST
      {
        path: pathSlicer(petroleumRoutes?.pump),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.pump)} show>
            <Pump />
          </Animate>
        ),
      },

      // PRICE LIST
      {
        path: pathSlicer(petroleumRoutes?.price),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.price)} show>
            <Price />
          </Animate>
        ),
      },

      // PRICE AUDIT LIST
      {
        path: pathSlicer(petroleumRoutes?.priceAudit),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.priceAudit)} show>
            <PriceAudit />
          </Animate>
        ),
      },

      // WORKSHEET LIST
      {
        path: pathSlicer(petroleumRoutes?.worksheet),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.worksheet)} show>
            <Worksheet />
          </Animate>
        ),
      },

      // ADD WORKSHEET
      {
        path: pathSlicer(petroleumRoutes?.addWorksheet),
        element: (
          <Animate show>
            <AddViewWorksheet />
          </Animate>
        ),
      },
      // VIEW WORKSHEET
      {
        path: pathSlicer(petroleumRoutes?.viewWorksheet),
        element: (
          <Animate show>
            <AddViewWorksheet />
          </Animate>
        ),
      },

      // ATTENDANCE
      {
        path: pathSlicer(petroleumRoutes?.attendance),
        element: (
          <Animate show>
            <Attendance />
          </Animate>
        ),
      },
      // EMPLOYEE ATTENDANCE
      {
        path: pathSlicer(petroleumRoutes?.employeeAttendance),
        element: (
          <Animate show>
            <EmployeeAttendance />
          </Animate>
        ),
      },
      // NOTIFICATION
      {
        path: pathSlicer(petroleumRoutes?.notification),
        element: (
          <Animate show>
            <Notification />
          </Animate>
        ),
      },
      // FUEL STOCK
      {
        path: pathSlicer(petroleumRoutes?.fuelStock),
        element: (
          <Animate show>
            <FuelStock />
          </Animate>
        ),
      },
      // FUEL STOCK
      {
        path: pathSlicer(petroleumRoutes?.fuelStockHistory),
        element: (
          <Animate show>
            <FuelStockHistory />
          </Animate>
        ),
      },
      // CREDIT CUSTOMER LIST
      {
        path: pathSlicer(petroleumRoutes?.creditCustomer),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.creditCustomer)} show>
            <CreditCustomer />
          </Animate>
        ),
      },

      // ADD CREDIT CUSTOMER
      {
        path: pathSlicer(petroleumRoutes?.addCreditCustomer),
        element: (
          <Animate show>
            <AddEditCreditCustomer />
          </Animate>
        ),
      },
      // VIEW CREDIT CUSTOMER
      {
        path: pathSlicer(petroleumRoutes?.editCreditCustomer),
        element: (
          <Animate show>
            <AddEditCreditCustomer />
          </Animate>
        ),
      },

      // CREDIT TRANSACTION LIST
      {
        path: pathSlicer(petroleumRoutes?.creditTransaction),
        element: (
          <Animate key={pathSlicer(petroleumRoutes?.creditTransaction)} show>
            <CreditTransaction />
          </Animate>
        ),
      },

      // ADD CREDIT TRANSACTION
      {
        path: pathSlicer(petroleumRoutes?.addCreditTransaction),
        element: (
          <Animate show>
            <AddViewCreditTransaction />
          </Animate>
        ),
      },
      // VIEW CREDIT TRANSACTION
      {
        path: pathSlicer(petroleumRoutes?.editCreditTransaction),
        element: (
          <Animate show>
            <AddViewCreditTransaction />
          </Animate>
        ),
      },
    ],
  },

  {
    path: '*',
    errorElement: <ErrorBoundary />,
    element: <PageNotFound />,
  },
]);

function RouterApp() {
  return <RouterProvider router={router} />;
}

export default RouterApp;
