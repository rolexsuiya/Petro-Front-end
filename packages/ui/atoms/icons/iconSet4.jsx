import { SvgIcon } from '@mui/material';

export function RightArrowIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M12 2.001c5.524 0 10 4.477 10 10s-4.476 10-10 10c-5.522 0-10-4.477-10-10s4.478-10 10-10m.781 5.469-.084-.073a.75.75 0 0 0-.883-.007l-.094.08-.072.084a.75.75 0 0 0-.007.883l.08.094 2.719 2.72H7.75l-.102.006a.75.75 0 0 0-.641.642L7 12l.007.102a.75.75 0 0 0 .641.641l.102.007h6.69l-2.72 2.72-.073.085a.75.75 0 0 0 1.05 1.05l.083-.073 4.002-4 .072-.085a.75.75 0 0 0 .008-.882l-.08-.094zl-.085-.073z"
      ></path>
    </SvgIcon>
  );
}

export function RightArrowWithoutBackgroundIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M13.704 4.284a1 1 0 1 0-1.403 1.424L17.67 11H4a1 1 0 1 0 0 2h13.665L12.3 18.285a1 1 0 0 0 1.403 1.424l6.925-6.822a1.25 1.25 0 0 0 0-1.78l-6.925-6.823Z"
      ></path>
    </SvgIcon>
  );
}

export function DownWhiteIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#fff"
        d="M19.716 13.704a1 1 0 1 0-1.425-1.403L13 17.67V4a1 1 0 0 0-2 0v13.665L5.715 12.3a1 1 0 0 0-1.425 1.403l6.823 6.925a1.25 1.25 0 0 0 1.78 0l6.823-6.925Z"
      ></path>
    </SvgIcon>
  );
}

export function UpWhiteIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#fff"
        d="M4.284 10.296A1 1 0 0 0 5.709 11.7L11 6.33V20a1 1 0 1 0 2 0V6.336l5.285 5.364a1 1 0 0 0 1.425-1.404l-6.823-6.924a1.25 1.25 0 0 0-1.78 0z"
      ></path>
    </SvgIcon>
  );
}

export function InfoIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M12 1.999c5.524 0 10.002 4.478 10.002 10.002 0 5.523-4.478 10.001-10.002 10.001S1.998 17.524 1.998 12.001C1.998 6.477 6.476 1.999 12 1.999m-.004 8.25a1 1 0 0 0-.992.885l-.007.116.003 5.502.007.117a1 1 0 0 0 1.987-.002L13 16.75l-.003-5.501-.007-.117a1 1 0 0 0-.994-.882ZM12 6.5a1.251 1.251 0 1 0 0 2.503A1.251 1.251 0 0 0 12 6.5"
      ></path>
    </SvgIcon>
  );
}

export function CompanyIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M2.924 4.129A2.25 2.25 0 0 1 5.171 2h1.158a2.25 2.25 0 0 1 2.246 2.129l.838 15.5A2.25 2.25 0 0 1 7.167 22H4.333a2.25 2.25 0 0 1-2.247-2.371zM9.512 22c.6-.625.95-1.488.9-2.425L9.855 9.284l4.666-3.862A.75.75 0 0 1 15.75 6v4.24l4.98-4.781A.75.75 0 0 1 22 6v13.75A2.25 2.25 0 0 1 19.75 22zM13 20.5h5V16a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1z"
      ></path>
    </SvgIcon>
  );
}

export function CreditCustomerIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M5.25 4A3.25 3.25 0 0 0 2 7.25v.25h13.45c.67-.62 1.566-1 2.55-1 .985 0 1.88.38 2.55 1H22v-.25A3.25 3.25 0 0 0 18.75 4zM2 14.75V9h12.463a3.7 3.7 0 0 0-.213 1.25 3.74 3.74 0 0 0 1.2 2.75h-.95a2.5 2.5 0 0 0-2.5 2.5v.5c0 .7.17 1.379.488 2H5.25A3.25 3.25 0 0 1 2 14.75m21 .75a1.5 1.5 0 0 0-1.5-1.5h-7a1.5 1.5 0 0 0-1.5 1.5v.5c0 1.971 1.86 4 5 4s5-2.029 5-4zm-2.25-5.25a2.75 2.75 0 1 0-5.5 0 2.75 2.75 0 0 0 5.5 0"
      ></path>
    </SvgIcon>
  );
}

export function TrendingUpIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#25c460"
        d="M14.003 5.5H21a1 1 0 0 1 .993.883L22 6.5v7a1 1 0 0 1-1.994.117L20 13.5l-.001-4.586-7.292 7.293a1 1 0 0 1-1.32.084l-.094-.083-2.296-2.292-5.288 5.29a1 1 0 0 1-1.497-1.32l.083-.095 5.994-5.996a1 1 0 0 1 1.32-.084l.094.083 2.296 2.292L18.584 7.5h-4.581a1 1 0 0 1-.993-.883l-.007-.117a1 1 0 0 1 .883-.993zH21z"
      ></path>
    </SvgIcon>
  );
}

export function AlertCircleIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#f44f5a"
        d="M12 1.999c5.524 0 10.002 4.478 10.002 10.002 0 5.523-4.478 10.001-10.002 10.001S1.998 17.524 1.998 12.001C1.998 6.477 6.476 1.999 12 1.999m0 1.5a8.502 8.502 0 1 0 0 17.003A8.502 8.502 0 0 0 12 3.5Zm-.004 7a.75.75 0 0 1 .744.648l.007.102.003 5.502a.75.75 0 0 1-1.493.102l-.007-.101-.003-5.502a.75.75 0 0 1 .75-.75ZM12 7.003A.999.999 0 1 1 12 9a.999.999 0 0 1 0-1.997"
      ></path>
    </SvgIcon>
  );
}

export function ContractIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M3 5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25v5.762a3.28 3.28 0 0 0-2.607.95L15.355 15H11.25a.75.75 0 1 0 0 1.5h2.605l-1.365 1.365a3.7 3.7 0 0 0-.97 1.712L11.166 21H5.25A2.25 2.25 0 0 1 3 18.75zm4.75 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3.5-1.75a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5zm0 3.75a.75.75 0 1 0 0 1.5h5.5a.75.75 0 1 0 0-1.5zm-4.5.75a1 1 0 1 0 2 0 1 1 0 0 0-2 0m1 4.75a1 1 0 1 0 0-2 1 1 0 0 0 0 2m11.35-4.08-5.903 5.902a2.7 2.7 0 0 0-.706 1.247l-.458 1.831a1.087 1.087 0 0 0 1.319 1.318l1.83-.457a2.7 2.7 0 0 0 1.248-.707l5.902-5.902A2.286 2.286 0 0 0 19.1 12.67"
      ></path>
    </SvgIcon>
  );
}

export function LocationIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="m18.157 16.882-1.187 1.174q-1.312 1.287-3.406 3.312a2.25 2.25 0 0 1-3.128 0l-3.491-3.396q-.658-.646-1.102-1.09a8.707 8.707 0 1 1 12.314 0M14.5 11a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0"
      ></path>
    </SvgIcon>
  );
}

export function BranchIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon fill="none" viewBox="0 0 24 24" {...rest} sx={rootSx}>
      <path
        fill="#0e70eb"
        d="M4 5.5a3.5 3.5 0 1 1 4.489 3.358 5.5 5.5 0 0 0 5.261 3.892h.33a3.501 3.501 0 0 1 6.92.75 3.5 3.5 0 0 1-6.92.75h-.33a6.99 6.99 0 0 1-5.5-2.67v3.5A3.501 3.501 0 0 1 7.5 22a3.5 3.5 0 0 1-.75-6.92V8.92A3.5 3.5 0 0 1 4 5.5"
      ></path>
    </SvgIcon>
  );
}

export function AdminIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M4.297 4h15.449A2.25 2.25 0 0 1 22 6.249v11.502A2.25 2.25 0 0 1 19.75 20H4.25A2.25 2.25 0 0 1 2 17.751v-7.207q.095.111.21.2a1.38 1.38 0 0 0 1.29.143v6.861a.75.75 0 0 0 .75.75h2.749v-2.753a1.75 1.75 0 0 1 1.607-1.743l.143-.006h6.495a1.75 1.75 0 0 1 1.744 1.606l.006.143v2.749h2.752a.75.75 0 0 0 .75-.75V6.249a.75.75 0 0 0-.75-.75H5.418l-.281-.09a.89.89 0 0 1-.564-.56zm9.824 3.878a2.998 2.998 0 0 1-3.27 4.89A3 3 0 0 1 9 9.999 3 3 0 0 1 12 7a3 3 0 0 1 2.121.878m-11.76.96.3.917a.363.363 0 0 0 .676.023l.008-.023.3-.916a1.89 1.89 0 0 1 1.199-1.197l.918-.3a.363.363 0 0 0 0-.684h-.018l-.919-.3a1.88 1.88 0 0 1-1.198-1.197l-.3-.918a.364.364 0 0 0-.552-.175.36.36 0 0 0-.132.175l-.3.917-.007.023a1.9 1.9 0 0 1-1.173 1.175l-.919.3a.364.364 0 0 0-.175.55.36.36 0 0 0 .175.134l.919.3a1.9 1.9 0 0 1 1.198 1.197Zm2.53 1.71.536-.175a1.12 1.12 0 0 0 .587-.472q.062-.107.1-.226l.174-.536a.22.22 0 0 1 .12-.124.21.21 0 0 1 .202.024.22.22 0 0 1 .077.102l.174.536a1.1 1.1 0 0 0 .7.698l.535.174h.01a.21.21 0 0 1 .141.2.21.21 0 0 1-.139.199l-.535.174a1.1 1.1 0 0 0-.7.699l-.173.534a.2.2 0 0 1-.078.1.212.212 0 0 1-.321-.1l-.174-.534a1.1 1.1 0 0 0-.7-.702l-.535-.174a.213.213 0 0 1-.1-.32.2.2 0 0 1 .1-.078Z"
      ></path>
    </SvgIcon>
  );
}

export function LocationUserIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M12 5a8 8 0 0 0-5.662 13.652 1 1 0 1 1-1.416 1.413A9.97 9.97 0 0 1 2 13C2 7.477 6.477 3 12 3s10 4.477 10 10c0 1.231-.223 2.41-.63 3.5h-.82a3.74 3.74 0 0 0 1.2-2.75 3.76 3.76 0 0 0-2.207-3.418A8 8 0 0 0 12.001 5Zm3.46 5.992a3.74 3.74 0 0 1 1.781-.915 6 6 0 1 0-9.484 7.166 1 1 0 1 0 1.415-1.415 4 4 0 1 1 6.289-4.837ZM12 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4m8 .862A2.75 2.75 0 0 0 18 11a2.75 2.75 0 1 0 2 .862M14.5 17.5h-.014A1.5 1.5 0 0 0 13 19v.5c0 .51.124 1.023.363 1.504a4.1 4.1 0 0 0 1.292 1.5c.836.605 1.967.996 3.346.996 3.14 0 5-2.029 5-4V19a1.5 1.5 0 0 0-1.5-1.5z"
      ></path>
    </SvgIcon>
  );
}

export function BranchUserIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M4.249 13.995h5.876a2.74 2.74 0 0 0-.62 1.53l-.009.22v4.5c0 .665.236 1.275.63 1.75l-.13.001c-3.42 0-5.943-1.072-7.486-3.236A2.75 2.75 0 0 1 2 17.164v-.92a2.25 2.25 0 0 1 2.249-2.249m10.497-2.5h3c.648 0 1.18.492 1.244 1.123l.007.127-.001 1.25h1.25c.967 0 1.75.784 1.75 1.75v4.5a1.75 1.75 0 0 1-1.75 1.75h-8a1.75 1.75 0 0 1-1.75-1.75v-4.5c0-.966.784-1.75 1.75-1.75h1.25v-1.25c0-.647.492-1.18 1.123-1.243zh3zm2.75 1.5h-2.5v1h2.5zM9.997 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10"
      ></path>
    </SvgIcon>
  );
}

export function UserIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M17.754 14a2.25 2.25 0 0 1 2.25 2.249v.918a2.75 2.75 0 0 1-.513 1.599C17.945 20.929 15.42 22 12 22c-3.422 0-5.945-1.072-7.487-3.237a2.75 2.75 0 0 1-.51-1.595v-.92a2.25 2.25 0 0 1 2.249-2.25h11.501ZM12 2.004a5 5 0 1 1 0 10 5 5 0 0 1 0-10"
      ></path>
    </SvgIcon>
  );
}

export function AddressIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M12 2a1 1 0 0 1 .993.883L13 3v1.314a7.754 7.754 0 0 1 6.686 6.687L21 11a1 1 0 0 1 .117 1.993L21 13h-1.314A7.754 7.754 0 0 1 13 19.686V21a1 1 0 0 1-1.993.117L11 21v-1.314A7.754 7.754 0 0 1 4.315 13H3a1 1 0 0 1-.117-1.993L3 11h1.314A7.754 7.754 0 0 1 11 4.315V3a1 1 0 0 1 1-1m0 4.25a5.75 5.75 0 1 0 0 11.5 5.75 5.75 0 0 0 0-11.5M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8"
      ></path>
    </SvgIcon>
  );
}

export function AmountIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className="icon icon-tabler icons-tabler-filled icon-tabler-coin-rupee"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path fill="none" d="M0 0h24v24H0z"></path>
      <path d="M17 3.34A10 10 0 1 1 2 12l.005-.324A10 10 0 0 1 17 3.34M15 7H9c-1.287 0-1.332 1.864-.133 1.993L9 9h1a2 2 0 0 1 1.732 1H9a1 1 0 0 0 0 2l2.732.001A2 2 0 0 1 10 13H9c-.89 0-1.337 1.077-.707 1.707l3 3a1 1 0 0 0 1.414 0l.083-.094a1 1 0 0 0-.083-1.32l-1.484-1.485.113-.037a4.01 4.01 0 0 0 2.538-2.77L15 12a1 1 0 0 0 0-2h-1.126a4 4 0 0 0-.33-.855L13.465 9H15a1 1 0 0 0 1-1l-.007-.117A1 1 0 0 0 15 7"></path>
    </SvgIcon>
  );
}

export function MobileIcon(props) {
  const { color, width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill={color ?? '#0e70eb'}
        d="M15.75 2A2.25 2.25 0 0 1 18 4.25v15.5A2.25 2.25 0 0 1 15.75 22h-7.5A2.25 2.25 0 0 1 6 19.75V4.25A2.25 2.25 0 0 1 8.25 2zm-2.5 16h-2.5a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5"
      ></path>
    </SvgIcon>
  );
}

export function RoleIcon(props) {
  const { color, width, height, rootStyle, ...rest } = props;

  const rootSx = {
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill={color ?? '#0e70eb'}
        d="M17.5 12a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11m-5.478 2A6.47 6.47 0 0 0 11 17.5c0 1.63.6 3.12 1.592 4.261q-1.194.24-2.592.24c-3.42 0-5.944-1.072-7.486-3.237a2.75 2.75 0 0 1-.51-1.595v-.92a2.25 2.25 0 0 1 2.249-2.25h7.77Zm2.832 3.146a.5.5 0 0 0-.707.707l2 2a.5.5 0 0 0 .707 0l4-4a.5.5 0 0 0-.707-.707L16.5 18.793zM10 2.004a5 5 0 1 1 0 10 5 5 0 0 1 0-10"
      ></path>
    </SvgIcon>
  );
}

export function FuelIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      className="icon icon-tabler icons-tabler-outline icon-tabler-gas-station"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path stroke="none" d="M0 0h24v24H0z"></path>
      <path
        fill="#D6E8FF"
        d="M14 11h1a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0V9l-3-3M4 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14M3 20h12"
      ></path>
      <path d="M18 7v1a1 1 0 0 0 1 1h1M4 11h10"></path>
    </SvgIcon>
  );
}

export function VehicleIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M2 5.25A2.25 2.25 0 0 1 4.25 3h10a2.25 2.25 0 0 1 2.25 2.25V6h1.55c.87 0 1.662.501 2.034 1.287l1.7 3.587c.142.301.216.63.216.963v5.413a2.25 2.25 0 0 1-2.25 2.25h-1.791a3 3 0 0 1-5.918 0H9.96a3 3 0 0 1-5.92-.01A2.25 2.25 0 0 1 2 17.25zM20.5 15.5h-1.25a.75.75 0 1 0 0 1.5h1.25zm-.317-4.5L18.73 7.929a.75.75 0 0 0-.678-.429H16.5V11zM7 20.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m9.5-1.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0"
      ></path>
    </SvgIcon>
  );
}

export function IncomeArrowIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'green.main',
    width: width ?? 20,
    height: height ?? 20,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#25c460"
        d="M1.999 12c0 5.522 4.477 10 10 10s10-4.478 10-10c0-5.524-4.477-10-10-10s-10 4.476-10 10m14.53-.28a.75.75 0 0 1 .073.976l-.072.084-4.001 4a.75.75 0 0 1-.977.073l-.084-.073-4-4.001a.75.75 0 0 1 .977-1.133l.084.073 2.72 2.722V7.748a.75.75 0 0 1 .649-.743l.101-.007a.75.75 0 0 1 .743.648l.007.102v6.69l2.72-2.72a.75.75 0 0 1 .977-.072l.084.072Z"
      ></path>
    </SvgIcon>
  );
}

export function OutgoingArrowIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'error.main',
    width: width ?? 20,
    height: height ?? 20,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#f44f5a"
        d="M22 12.001c0-5.523-4.476-10-10-10-5.522 0-10 4.477-10 10s4.478 10 10 10c5.524 0 10-4.477 10-10m-14.53.28a.75.75 0 0 1-.073-.976l.073-.085 4-4a.75.75 0 0 1 .977-.073l.085.073 4 4.001a.75.75 0 0 1-.977 1.133l-.084-.072-2.72-2.722v6.691a.75.75 0 0 1-.649.744L12 17a.75.75 0 0 1-.743-.648l-.007-.102V9.56l-2.72 2.72a.75.75 0 0 1-.976.073l-.084-.073Z"
      ></path>
    </SvgIcon>
  );
}

export function InfoCircleFilledIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    // fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className="icon icon-tabler icons-tabler-filled icon-tabler-info-circle"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path fill="none" d="M0 0h24v24H0z"></path>
      <path d="M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1-19.995.324L2 12l.004-.28C2.152 6.327 6.57 2 12 2m0 9h-1l-.117.007a1 1 0 0 0 0 1.986L11 13v3l.007.117a1 1 0 0 0 .876.876L12 17h1l.117-.007a1 1 0 0 0 .876-.876L14 16l-.007-.117a1 1 0 0 0-.764-.857l-.112-.02L13 15v-3l-.007-.117a1 1 0 0 0-.876-.876zm.01-3-.127.007a1 1 0 0 0 0 1.986L12 10l.127-.007a1 1 0 0 0 0-1.986z"></path>
    </SvgIcon>
  );
}

export function WorksheetDateIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      className="icon icon-tabler icons-tabler-outline icon-tabler-calendar-cog"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path stroke="none" d="M0 0h24v24H0z"></path>
      <path d="M12 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M16 3v4M8 3v4M4 11h16M17.001 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M19.001 15.5V17M19.001 21v1.5M22.032 17.25l-1.299.75M17.27 20l-1.3.75M15.97 17.25l1.3.75M20.733 20l1.3.75"></path>
    </SvgIcon>
  );
}

export function WorksheetTimeIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M15.25 13.5h-4a.75.75 0 0 1-.75-.75v-6a.75.75 0 0 1 1.5 0V12h3.25a.75.75 0 0 1 0 1.5M12 2C6.478 2 2 6.478 2 12s4.478 10 10 10 10-4.478 10-10S17.522 2 12 2"
      ></path>
    </SvgIcon>
  );
}

export function AddIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    // fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className="icon icon-tabler icons-tabler-filled icon-tabler-circle-plus"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path fill="none" d="M0 0h24v24H0z"></path>
      <path d="M4.929 4.929A10 10 0 1 1 19.07 19.07 10 10 0 0 1 4.93 4.93zM13 9a1 1 0 1 0-2 0v2H9a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2z"></path>
    </SvgIcon>
  );
}

export function AddOutlineIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      className="icon icon-tabler icons-tabler-outline icon-tabler-circle-plus"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path stroke="none" d="M0 0h24v24H0z"></path>
      <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0M9 12h6M12 9v6"></path>
    </SvgIcon>
  );
}

export function ClearIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M10 4a2 2 0 1 1 4 0v3.5h2.75A2.25 2.25 0 0 1 19 9.75v1.75H5.09a40 40 0 0 0-.018-1.869C5.035 8.493 5.938 7.5 7.112 7.5H10zm-4.961 9H19v1.146a1.75 1.75 0 0 0-2.45 1.604v2.443a1.75 1.75 0 0 0-2.037 2.794L15.525 22h-4.971c.165-.384.36-.872.532-1.388a9.5 9.5 0 0 0 .356-1.341 4 4 0 0 0 .056-.463l.002-.035v-.023a.75.75 0 0 0-1.5-.01 3 3 0 0 1-.036.271c-.04.225-.124.596-.3 1.127A17 17 0 0 1 8.908 22H7.566c.122-.267.262-.584.407-.929.406-.969.88-2.235 1.02-3.215a.75.75 0 0 0-1.485-.212c-.11.77-.512 1.879-.918 2.847A32 32 0 0 1 5.91 22H3.75a.75.75 0 0 1-.63-1.157c.948-1.465 1.47-3.581 1.735-5.729A31 31 0 0 0 5.039 13"
      ></path>
      <path
        fill="#0e70eb"
        d="M15.22 19.22a.75.75 0 0 1 1.06 0l1.27 1.27v-4.74a.75.75 0 0 1 1.5 0v4.64l1.17-1.17a.75.75 0 1 1 1.06 1.06l-2.5 2.5a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 0 1 0-1.06"
      ></path>
    </SvgIcon>
  );
}

export function CloseCircleIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m3.53 6.47-.084-.073a.75.75 0 0 0-.882-.007l-.094.08L12 10.939l-2.47-2.47-.084-.072a.75.75 0 0 0-.882-.007l-.094.08-.073.084a.75.75 0 0 0-.007.882l.08.094L10.939 12l-2.47 2.47-.072.084a.75.75 0 0 0-.007.882l.08.094.084.073a.75.75 0 0 0 .882.007l.094-.08L12 13.061l2.47 2.47.084.072a.75.75 0 0 0 .882.007l.094-.08.073-.084a.75.75 0 0 0 .007-.882l-.08-.094L13.061 12l2.47-2.47.072-.084a.75.75 0 0 0 .007-.882zl-.084-.073z"
      ></path>
    </SvgIcon>
  );
}

export function CloseIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="m4.21 4.387.083-.094a1 1 0 0 1 1.32-.083l.094.083L12 10.585l6.293-6.292a1 1 0 1 1 1.414 1.414L13.415 12l6.292 6.293a1 1 0 0 1 .083 1.32l-.083.094a1 1 0 0 1-1.32.083l-.094-.083L12 13.415l-6.293 6.292a1 1 0 0 1-1.414-1.414L10.585 12 4.293 5.707a1 1 0 0 1-.083-1.32l.083-.094z"
      ></path>
    </SvgIcon>
  );
}

export function HomeIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
      sx={rootSx}
    >
      <path
        d="M10.55 2.533a2.25 2.25 0 0 1 2.9 0l6.75 5.695c.508.427.8 1.056.8 1.72v9.802a1.75 1.75 0 0 1-1.75 1.75h-3a1.75 1.75 0 0 1-1.75-1.75v-5a.75.75 0 0 0-.75-.75h-3.5a.75.75 0 0 0-.75.75v5a1.75 1.75 0 0 1-1.75 1.75h-3A1.75 1.75 0 0 1 3 19.75V9.947c0-.663.292-1.292.8-1.72l6.75-5.694Z"
        fill="#0e70eb"
      />
    </SvgIcon>
  );
}

export function NoteWithPersonIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      sx={rootSx}
      {...rest}
    >
      <path
        fill="#0e70eb"
        d="M16.25 2a.75.75 0 0 1 .742.648L17 2.75v.749h.749a2.25 2.25 0 0 1 2.25 2.25v4.328A3.752 3.752 0 0 0 14.463 12H7.248l-.102.007a.75.75 0 0 0 0 1.486l.102.007h7.01A3.74 3.74 0 0 0 15.45 16h-.951a2.5 2.5 0 0 0-2.5 2.5v.5c0 1.1.422 2.152 1.173 3.005h-7.42a2.25 2.25 0 0 1-2.25-2.25L3.5 5.75A2.25 2.25 0 0 1 5.75 3.5l.747-.001V2.75a.75.75 0 0 1 1.494-.102l.007.102v.749H11V2.75a.75.75 0 0 1 1.494-.102l.007.102v.749h2.998V2.75a.75.75 0 0 1 .75-.75Zm-5.003 14H7.248l-.102.007a.75.75 0 0 0 0 1.486l.102.007h3.999l.102-.007a.75.75 0 0 0 0-1.486zm5-8H7.249l-.102.007a.75.75 0 0 0 0 1.486l.102.007h9l.101-.007a.75.75 0 0 0 0-1.486L16.248 8ZM18 10.5c.788 0 1.498.331 2 .861a2.74 2.74 0 0 1 .75 1.889 2.74 2.74 0 0 1-.75 1.888 2.75 2.75 0 1 1-2-4.638m-5 8a1.5 1.5 0 0 1 1.5-1.5h7a1.5 1.5 0 0 1 1.5 1.5v.5c0 1.971-1.86 4-5 4-1.784 0-3.154-.654-4.006-1.58C13.346 20.715 13 19.852 13 19z"
      ></path>
    </SvgIcon>
  );
}

export function WorksheetIcon(props) {
  const { width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M10.25 2h3.5a2.25 2.25 0 0 1 2.236 2h1.764A2.25 2.25 0 0 1 20 6.25v5.248A6.5 6.5 0 0 0 12.81 22H6.25A2.25 2.25 0 0 1 4 19.75V6.25A2.25 2.25 0 0 1 6.25 4h1.764a2.25 2.25 0 0 1 2.236-2m3.5 1.5h-3.5a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5m.528 10.476a2 2 0 0 1-1.441 2.496l-.584.144a5.7 5.7 0 0 0 .006 1.807l.54.13a2 2 0 0 1 1.45 2.51l-.187.632c.44.386.94.699 1.484.922l.494-.52a2 2 0 0 1 2.899.001l.498.525a5.3 5.3 0 0 0 1.483-.913l-.198-.686a2 2 0 0 1 1.441-2.496l.584-.144a5.7 5.7 0 0 0-.006-1.808l-.54-.13a2 2 0 0 1-1.45-2.51l.187-.63a5.3 5.3 0 0 0-1.484-.922l-.493.518a2 2 0 0 1-2.9 0l-.498-.525c-.544.22-1.044.53-1.483.912zM17.5 19c-.8 0-1.45-.672-1.45-1.5S16.7 16 17.5 16s1.45.672 1.45 1.5S18.3 19 17.5 19"
      ></path>
    </SvgIcon>
  );
}

export function EditIcon(props) {
  const { color, width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: color ?? 'primary.main',
    width: width ?? 24,
    height: height ?? 24,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill={color ?? '#0e70eb'}
        d="M13.94 5 19 10.06 9.062 20a2.25 2.25 0 0 1-.999.58l-5.116 1.395a.75.75 0 0 1-.92-.921l1.395-5.116a2.25 2.25 0 0 1 .58-.999L13.938 5Zm7.09-2.03a3.58 3.58 0 0 1 0 5.06l-.97.97L15 3.94l.97-.97a3.58 3.58 0 0 1 5.06 0"
      ></path>
    </SvgIcon>
  );
}

export function RightArraoeOnlyIcon(props) {
  const { color, width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: color ?? 'primary.main',
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0e70eb"
        d="M11.273 3.687a1 1 0 1 1 1.454-1.374l8.5 9a1 1 0 0 1 0 1.374l-8.5 9.001a1 1 0 1 1-1.454-1.373L19.125 12z"
      ></path>
    </SvgIcon>
  );
}

export function DividerShortIcon(props) {
  const { color, width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: color ?? 'primary.main',
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path fill="#0e70eb" d="M11 5v14a1 1 0 1 0 2 0V5a1 1 0 1 0-2 0"></path>
    </SvgIcon>
  );
}

export function DividerLongIcon(props) {
  const { color, width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: color ?? 'primary.main',
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
      sx={rootSx}
    >
      <path fill="#0e70eb" d="M11 3v18a1 1 0 1 0 2 0V3a1 1 0 1 0-2 0"></path>
    </SvgIcon>
  );
}

export function PinIcon(props) {
  const { color, width, height, rootStyle, ...rest } = props;

  const rootSx = {
    fill: 'none',
    color: color ?? 'primary.main',
    width: width ?? 16,
    height: height ?? 16,
    ...rootStyle,
  };
  return (
    // <SvgIcon
    //   fill="none"
    //   viewBox="0 0 24 24"
    //   xmlns="http://www.w3.org/2000/svg"
    //   {...rest}
    //   sx={rootSx}
    // >
    //   <path
    //     d="m21.068 7.758-4.826-4.826a2.75 2.75 0 0 0-4.404.715l-2.435 4.87a.75.75 0 0 1-.426.374L4.81 10.33a1.25 1.25 0 0 0-.476 2.065L7.439 15.5 3 19.94V21h1.06l4.44-4.44 3.104 3.105a1.25 1.25 0 0 0 2.066-.476l1.44-4.166a.75.75 0 0 1 .373-.426l4.87-2.435a2.75 2.75 0 0 0 .715-4.404Z"
    //     fill="#0e70eb"
    //   />
    // </SvgIcon>
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 161 161"
      {...rest}
      sx={rootSx}
    >
      <path
        fill="#0E70EB"
        stroke="#0E70EB"
        strokeWidth="2.567"
        d="M80.5 22.167c-16.085 0-29.167 13.08-29.167 29.166 0 14.423 10.534 26.401 24.306 28.73v53.909a4.86 4.86 0 0 0 4.861 4.861 4.86 4.86 0 0 0 4.861-4.861v-53.91c13.772-2.328 24.306-14.306 24.306-28.729 0-16.085-13.082-29.166-29.167-29.166Zm-4.861 29.166a4.863 4.863 0 0 1-4.861-4.86 4.863 4.863 0 0 1 4.86-4.862 4.863 4.863 0 0 1 4.862 4.861 4.863 4.863 0 0 1-4.861 4.861Z"
      ></path>
    </SvgIcon>
  );
}

export function TrashIcon(props) {
  const { rootStyle, ...rest } = props;

  const rootSx = {
    width: 15.2,
    height: 16,
    color: '#f44f5a',
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 15.2 16"
      {...rest}
      sx={rootSx}
    >
      <path
        d="M12.6 4a2.809 2.809 0 00-2.768 2.4H7.1a.539.539 0 00-.192 0H5.6a.6.6 0 100 1.2h.855l1.007 10.412A2.208 2.208 0 009.652 20h5.895a2.207 2.207 0 002.19-1.988L18.744 7.6h.856a.6.6 0 100-1.2h-1.3a.6.6 0 00-.192 0h-2.74A2.809 2.809 0 0012.6 4zm0 1.2a1.585 1.585 0 011.545 1.2h-3.09A1.585 1.585 0 0112.6 5.2zM7.66 7.6h9.879l-1 10.3a.992.992 0 01-1 .9H9.652a.993.993 0 01-1-.9zm3.53 1.991a.6.6 0 00-.591.609v6a.6.6 0 101.2 0v-6a.6.6 0 00-.609-.609zm2.8 0a.6.6 0 00-.591.609v6a.6.6 0 101.2 0v-6a.6.6 0 00-.609-.609z"
        transform="translate(-5 -4)"
        fill="currentColor"
      />
    </SvgIcon>
  );
}

export function TrashWithBorder(props) {
  const { rootStyle, ...rest } = props;
  const rootSx = {
    width: 63.3,
    height: 63.3,
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 63.6 63.6"
      sx={rootSx}
      {...rest}
    >
      <g data-name="Group 5143">
        <path
          data-name="Path 943"
          d="M50.033 25a25.033 25.033 0 1025.033 25.033A25.033 25.033 0 0050.033 25z"
          transform="translate(-14.5 -14.5) translate(-3.266 -3.466)"
          fill="#feeaea"
        />
        <path
          data-name="Path 944"
          d="M46.3 16a30.3 30.3 0 1030.3 30.3A30.3 30.3 0 0046.3 16z"
          fill="none"
          stroke="#444b54"
          strokeWidth={3}
          transform="translate(-14.5 -14.5)"
        />
        <path
          data-name="trash-can (1)"
          d="M16.8 4a3.614 3.614 0 00-3.6 3.6H6.9a.9.9 0 100 1.8h1.5v15.3a3.3 3.3 0 003.3 3.3h10.2a3.3 3.3 0 003.3-3.3V9.4h1.5a.9.9 0 100-1.8h-6.3A3.614 3.614 0 0016.8 4zm0 1.8a1.787 1.787 0 011.8 1.8H15a1.787 1.787 0 011.8-1.8zm-2.7 6.6a.9.9 0 01.9.9v9a.9.9 0 11-1.8 0v-9a.9.9 0 01.9-.9zm5.4 0a.9.9 0 01.9.9v9a.9.9 0 01-1.8 0v-9a.9.9 0 01.9-.9z"
          transform="translate(-14.5 -14.5) translate(29.967 30.3)"
          fill="#f44f5a"
        />
      </g>
    </SvgIcon>
  );
}

export function CameraIcon(props) {
  const { rootStyle, ...rest } = props;
  const rootSx = {
    height: 14,
    width: 14,
    color: '#007965',
    ...rootStyle,
  };
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      width="13.333"
      height="12"
      viewBox="0 0 13.333 12"
      {...rest}
      sx={rootSx}
    >
      <path
        id="icons8-compact-camera_1_"
        data-name="icons8-compact-camera (1)"
        d="M6.167,5a.5.5,0,0,0-.5.5v.227A2.169,2.169,0,0,0,4,7.833v7A2.169,2.169,0,0,0,6.167,17h9a2.169,2.169,0,0,0,2.167-2.167v-7a2.169,2.169,0,0,0-2.167-2.167H9V5.5A.5.5,0,0,0,8.5,5Zm.667,3.333h1a.5.5,0,0,1,0,1h-1a.5.5,0,1,1,0-1Zm5.167,0a3,3,0,1,1-3,3A3,3,0,0,1,12,8.333Zm0,1a2,2,0,1,0,2,2A2,2,0,0,0,12,9.333Z"
        transform="translate(-4 -5)"
        fill="currentColor"
      />
    </SvgIcon>
  );
}

export function PriceAuditEmptyStateIcon(props) {
  const { rootStyle, ...rest } = props;

  const rootSx = {
    width: 200,
    height: 200,
    ...rootStyle,
  };

  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      {...rest}
      sx={rootSx}
    >
      <g id="freepik--background-complete--inject-1">
        <path
          fill="#ebebeb"
          d="M0 382.4h500v.25H0zM416.78 398.49h33.12v.25h-33.12zM322.53 401.21h8.69v.25h-8.69zM396.59 389.21h19.19v.25h-19.19zM52.46 390.89h43.19v.25H52.46zM104.56 390.89h6.33v.25h-6.33zM131.47 395.11h93.68v.25h-93.68zM237 337.8H43.91a5.71 5.71 0 0 1-5.7-5.71V60.66a5.71 5.71 0 0 1 5.7-5.66H237a5.71 5.71 0 0 1 5.71 5.71v271.38a5.71 5.71 0 0 1-5.71 5.71M43.91 55.2a5.46 5.46 0 0 0-5.45 5.46v271.43a5.46 5.46 0 0 0 5.45 5.46H237a5.47 5.47 0 0 0 5.46-5.46V60.66A5.47 5.47 0 0 0 237 55.2ZM453.31 337.8h-193.1a5.72 5.72 0 0 1-5.71-5.71V60.66a5.72 5.72 0 0 1 5.71-5.66h193.1a5.71 5.71 0 0 1 5.69 5.66v271.43a5.71 5.71 0 0 1-5.69 5.71M260.21 55.2a5.47 5.47 0 0 0-5.46 5.46v271.43a5.47 5.47 0 0 0 5.46 5.46h193.1a5.47 5.47 0 0 0 5.46-5.46V60.66a5.47 5.47 0 0 0-5.46-5.46Z"
        ></path>
        <path fill="#ebebeb" d="M277.24 297.33h-95.18V82.92h95.18z"></path>
        <path fill="#fafafa" d="M273.65 86.94v206.37h-88V86.94z"></path>
        <path fill="#f5f5f5" d="M230.66 295.32h-2.02V85.91h2.02z"></path>
        <path fill="#e0e0e0" d="M279.44 90.22h-99.57V80.13h99.57z"></path>
        <path
          fill="#f5f5f5"
          d="M279.44 92.53h-99.57v-1.2h99.57zM279.44 95.25h-99.57v-1.2h99.57zM279.44 97.96h-99.57v-1.2h99.57zM279.44 100.68h-99.57v-1.2h99.57zM279.44 103.39h-99.57v-1.2h99.57zM279.44 106.11h-99.57v-1.2h99.57zM279.44 108.82h-99.57v-1.2h99.57zM279.44 111.54h-99.57v-1.2h99.57zM279.44 114.25h-99.57v-1.2h99.57zM279.44 116.96h-99.57v-1.2h99.57zM279.44 119.68h-99.57v-1.2h99.57zM279.44 122.39h-99.57v-1.2h99.57zM279.44 125.11h-99.57v-1.2h99.57zM279.44 127.82h-99.57v-1.2h99.57zM279.44 130.54h-99.57v-1.2h99.57zM279.44 133.25h-99.57v-1.2h99.57zM279.44 135.97h-99.57v-1.2h99.57zM279.44 138.68h-99.57v-1.2h99.57z"
        ></path>
        <path fill="#ebebeb" d="M164.57 297.33H69.39V82.92h95.18z"></path>
        <path fill="#fafafa" d="M160.97 86.94v206.37h-88V86.94z"></path>
        <path fill="#f5f5f5" d="M117.99 295.32h-2.02V85.91h2.02z"></path>
        <path fill="#e0e0e0" d="M166.76 90.22H67.19V80.13h99.57z"></path>
        <path
          fill="#f5f5f5"
          d="M166.76 92.53H67.19v-1.2h99.57zM166.76 95.25H67.19v-1.2h99.57zM166.76 97.96H67.19v-1.2h99.57zM166.76 100.68H67.19v-1.2h99.57zM166.76 103.39H67.19v-1.2h99.57zM166.76 106.11H67.19v-1.2h99.57zM166.76 108.82H67.19v-1.2h99.57zM166.76 111.54H67.19v-1.2h99.57zM166.76 114.25H67.19v-1.2h99.57zM166.76 116.96H67.19v-1.2h99.57zM166.76 119.68H67.19v-1.2h99.57zM166.76 122.39H67.19v-1.2h99.57zM166.76 125.11H67.19v-1.2h99.57zM166.76 127.82H67.19v-1.2h99.57zM166.76 130.54H67.19v-1.2h99.57zM166.76 133.25H67.19v-1.2h99.57zM166.76 135.97H67.19v-1.2h99.57zM166.76 138.68H67.19v-1.2h99.57z"
        ></path>
        <path fill="#e0e0e0" d="M432.81 80.89v93.07H313.05V80.89z"></path>
        <path fill="#ebebeb" d="M314.71 82.55h116.44v89.75H314.71z"></path>
        <path fill="#e0e0e0" d="M374.37 98.76h1.04v12.52h-1.04z"></path>
        <path
          fill="#e0e0e0"
          d="M403.86 151.56h-1.04v-39.77h-51.78v22.59H350v-23.62h53.86z"
        ></path>
        <path
          fill="#e0e0e0"
          d="M335.66 147.12h-1.03v-13.25h30.07v12.82h-1.03V134.9h-28.01z"
        ></path>
        <path
          fill="#f5f5f5"
          d="M388.24 103.36h-26.71v-9.2h26.71zM362.86 126.21H337.4v-9.99h25.46zM372.93 151.84h-17.49v-10.31h17.49zM344.51 151.03h-18.73v-7.83h18.73zM415.64 131.69h-28.93v-13.35h28.93zM412.58 156.44h-18.47v-9.75h18.47zM378.875 111.597l-3.988 3.988-3.988-3.988 3.988-3.988zM354.512 134.394l-3.988 3.988-3.988-3.988 3.988-3.988z"
        ></path>
        <path
          fill="#e0e0e0"
          d="M376.83 332.32c0-.41 1.39-41.07 8-47.5 6.43-6.26 13.81-.24 14.12 0l.66-.79c-.08-.07-8.41-6.87-15.51 0-6.91 6.72-8.26 46.52-8.31 48.21Z"
        ></path>
        <path
          fill="#e0e0e0"
          d="M376.26 340.31c.05-.49 4.52-48.82-13.12-69.07l-.79.68c17.36 19.92 12.93 67.8 12.88 68.29Z"
        ></path>
        <path
          fill="#e0e0e0"
          d="m376.92 335.19 1-.06c0-.55-3.45-54.94 9.49-66.85l-.7-.76c-13.28 12.24-9.94 65.42-9.79 67.67"
        ></path>
        <path
          fill="#e0e0e0"
          d="M375.23 335.16h1c0-1.5-.43-36.74-10.44-42.48a7.07 7.07 0 0 0-6.48-.63c-6.05 2.5-9.05 13.27-9.18 13.73l1 .27c0-.1 3-10.74 8.58-13.05a6.11 6.11 0 0 1 5.56.58c9.54 5.42 9.96 41.22 9.96 41.58M379.13 335.19l1-.06c0-.28-1.51-27.85 5.93-37.56 1.81-2.36 3.76-3.48 5.83-3.33 4.88.34 9 7.47 9 7.54l.9-.51c-.18-.31-4.4-7.69-9.84-8.07-2.42-.17-4.69 1.09-6.72 3.74-7.63 10.06-6.17 37.06-6.1 38.25"
        ></path>
        <path
          fill="#e0e0e0"
          d="M377.5 338.94c.2-2.67 4.86-65.63-3.34-76.72l-.83.61c8 10.79 3.18 75.38 3.14 76Z"
        ></path>
        <path
          fill="#ebebeb"
          d="M357.12 298.43s4.92 1.81 3.46 6.09-17 11.34-17 11.34-6.52-6-.54-15.69 13.96-4.81 14.08-1.74M378.51 290.28s-5.24-.22-5.54 4.29 11.36 17 11.36 17 8.31-3 6.52-14.27-11.04-9.8-12.34-7.02M383 268.66s-3.5-.38-3.21-2.5 13.58-7.61 21.42 1.25c0 0-5 8.63-12.28 8.74s-5.93-7.49-5.93-7.49M376.44 263.49s3.16 1.53 4.05-.42-7.49-13.64-18.85-10.27c0 0-.3 10 5.81 13.92s8.99-3.23 8.99-3.23"
        ></path>
        <path
          fill="#ebebeb"
          d="M393 296.71s-2.41-1.95.19-2.9 15.37-.68 15.5 12c0 0-14.87 2.47-16.71-2.35s1.02-6.75 1.02-6.75M362.66 268.34s2.41-1.94-.19-2.89-15.37-.68-15.51 12c0 0 14.87 2.47 16.71-2.34s-1.01-6.77-1.01-6.77M370.52 278.53s.21-2.37-1.7-1.44-8.57 8.11-1.67 14.92c0 0 9.29-6.88 7.61-10.46s-4.24-3.02-4.24-3.02M395.13 281.9s-1.44-1.89.67-2.12 11.57 2.29 9.37 11.73c0 0-11.52-.86-12-4.79s1.96-4.82 1.96-4.82"
        ></path>
        <path fill="#f0f0f0" d="M356.2 370.22h39.54l4.27-43.29h-48.07z"></path>
        <path fill="#e6e6e6" d="M402.12 331.7h-52.29v-9.55h52.29z"></path>
      </g>
      <g id="freepik--Shadow--inject-1">
        <ellipse
          id="freepik--path--inject-1"
          cx="250"
          cy="416.24"
          fill="#f5f5f5"
          rx="193.89"
          ry="11.32"
        ></ellipse>
      </g>
      <g id="freepik--icon-2--inject-1">
        <circle
          cx="359.09"
          cy="143.01"
          r="29.49"
          fill="#0E70EB"
          transform="rotate(-45 359.092 143)"
        ></circle>
        <circle
          cx="359.09"
          cy="143.01"
          r="29.49"
          fill="#fff"
          opacity="0.5"
          transform="rotate(-45 359.092 143)"
        ></circle>
        <path
          fill="#263238"
          d="M374.45 122.06v35.69l-6.21 6.21h-24.5v-41.9z"
        ></path>
        <path
          fill="#fff"
          d="M374.45 122.06v35.69l-6.21 6.21h-24.5v-41.9z"
          opacity="0.9"
        ></path>
        <path
          d="m374.45 157.75-6.21 6.21v-6.21z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <g opacity="0.2" style={{ isolation: 'isolate' }}>
          <path d="M350.97 126.89h19.79v1.18h-19.79zM347.44 129.84h23.32v1.18h-23.32zM347.44 132.79h23.32v1.18h-23.32zM347.44 135.74h8.02v1.18h-8.02zM350.97 138.69h19.79v1.18h-19.79zM347.44 141.64h23.32v1.18h-23.32zM347.44 144.59h23.32v1.18h-23.32zM347.44 147.54h23.32v1.18h-23.32zM347.44 150.49h23.32v1.18h-23.32zM347.44 153.44h15.08v1.18h-15.08z"></path>
        </g>
        <path
          fill="#0E70EB"
          d="M359.06 176a32.7 32.7 0 0 1-9.43-1.39l.3-1a31.8 31.8 0 0 0 12.54 1.16l.11 1a34 34 0 0 1-3.52.23m5.68-.49-.18-1a32 32 0 0 0 5.11-1.33l.34 1a34 34 0 0 1-5.27 1.34Zm-20.18-2.89c-.65-.32-1.3-.67-1.92-1l.52-.9c.61.35 1.23.69 1.86 1Zm36.64-5.12-.7-.77c.52-.47 1-1 1.52-1.47l.75.73c-.51.53-1.04 1.01-1.57 1.52Zm-48.34-4.5a33 33 0 0 1-2.93-4.59l.92-.49a31.7 31.7 0 0 0 2.84 4.45Zm53.36-1.24-.85-.6c.49-.71 1-1.45 1.4-2.21a31.8 31.8 0 0 0 3.59-9.35l1 .22a33.2 33.2 0 0 1-3.71 9.65c-.43.82-.92 1.58-1.43 2.32ZM329 156.48a33.1 33.1 0 0 1-2.87-12.68h1a31.9 31.9 0 0 0 2.77 12.28Zm62.79-8.78-1-.15a32.5 32.5 0 0 0 .32-4.51v-.75h1v.78a33 33 0 0 1-.35 4.63Zm-64.31-9.2-1-.14c.1-.72.23-1.44.38-2.15l1 .21c-.19.69-.31 1.39-.41 2.08Zm60.83-8.5c-.28-.64-.59-1.28-.92-1.9l.92-.49c.34.64.66 1.3 1 2Zm-55.49-5.14-.85-.6a33 33 0 0 1 3.45-4.21l.75.72a32 32 0 0 0-3.38 4.09Zm51.74-1.21a31.7 31.7 0 0 0-9.46-8.32l.18-.49.26-.45-.26.45.34-.41a32.9 32.9 0 0 1 9.77 8.59Zm-46.88-4.35-.7-.77a32.9 32.9 0 0 1 11.18-6.65l.35 1a31.9 31.9 0 0 0-10.86 6.42Zm35.48-5a31.4 31.4 0 0 0-4.92-1.93l.3-1a32 32 0 0 1 5.07 2Zm-19.55-2.77-.18-1c.72-.13 1.44-.23 2.16-.31l.11 1c-.7.09-1.43.19-2.12.31Z"
        ></path>
        <path
          fill="#0E70EB"
          d="m333.69 208.49-.74-.74 24.96-24.96v-7.31h1.04v7.74z"
        ></path>
        <path
          fill="#0E70EB"
          d="M331.85 212.17a2.59 2.59 0 0 1-1.83-4.42 2.59 2.59 0 1 1 1.83 4.42m0-4.13a1.55 1.55 0 1 0 1.1.45 1.55 1.55 0 0 0-1.1-.49Z"
        ></path>
      </g>
      <g id="freepik--icon-1--inject-1">
        <circle
          cx="163.55"
          cy="97.78"
          r="29.49"
          fill="#0E70EB"
          transform="rotate(-45 163.541 97.779)"
        ></circle>
        <circle
          cx="163.55"
          cy="97.78"
          r="29.49"
          fill="#fff"
          opacity="0.5"
          transform="rotate(-45 163.541 97.779)"
        ></circle>
        <path
          fill="#0E70EB"
          d="M163.52 130.78a32.7 32.7 0 0 1-9.44-1.38l.3-1a31.8 31.8 0 0 0 12.54 1.16l.11 1a34 34 0 0 1-3.51.22m5.67-.49-.18-1a32 32 0 0 0 5.11-1.33l.34 1a33 33 0 0 1-5.27 1.33M149 127.41c-.65-.32-1.29-.67-1.92-1l.52-.9q.91.52 1.86 1Zm36.64-5.12-.7-.77c.52-.47 1-1 1.52-1.47l.75.73c-.5.52-1.03 1.03-1.56 1.51Zm-48.34-4.48a33 33 0 0 1-2.93-4.59l.92-.49a32 32 0 0 0 2.84 4.45Zm53.37-1.25-.86-.59c.49-.71 1-1.45 1.4-2.21a31.8 31.8 0 0 0 3.59-9.35l1 .22a33.2 33.2 0 0 1-3.71 9.65c-.42.78-.91 1.55-1.41 2.28Zm-57.26-5.3a32.9 32.9 0 0 1-2.86-12.69h1a31.75 31.75 0 0 0 2.78 12.28Zm62.79-8.78-1-.15a31 31 0 0 0 .32-4.52v-.75h1v.77a33 33 0 0 1-.31 4.65Zm-64.31-9.2-1-.14c.1-.72.23-1.44.38-2.15l1 .21c-.15.69-.27 1.39-.37 2.08Zm60.83-8.5c-.28-.65-.59-1.29-.92-1.9l.92-.49c.34.64.66 1.3 1 2Zm-55.48-5.15-.86-.59a33 33 0 0 1 3.45-4.21l.75.72a31 31 0 0 0-3.33 4.08Zm51.76-1.2a31.7 31.7 0 0 0-9.46-8.32l.44-1h.08a32.9 32.9 0 0 1 9.77 8.59Zm-46.9-4.35-.69-.77a32.75 32.75 0 0 1 11.17-6.65l.35 1a31.75 31.75 0 0 0-10.83 6.42m35.48-5a32.4 32.4 0 0 0-4.92-1.92l.3-1a33 33 0 0 1 5.07 2ZM158 66.31l-.18-1c.72-.12 1.44-.23 2.16-.3l.11 1c-.66.08-1.37.18-2.09.3M163.55 147.1a2.62 2.62 0 0 1-1.84-.76 2.59 2.59 0 1 1 3.67 0 2.62 2.62 0 0 1-1.83.76m0-4.14a1.55 1.55 0 1 0 1.09.45 1.55 1.55 0 0 0-1.09-.41Z"
        ></path>
        <path fill="#0E70EB" d="M163.02 130.22h1.04v12.22h-1.04z"></path>
        <path
          fill="#fff"
          d="M170.9 111.56a7.07 7.07 0 0 1-14.06 1.08 6.4 6.4 0 0 1-.09-1.08 7.07 7.07 0 0 1 7-7.08h.07a7.07 7.07 0 0 1 7.08 7.08"
          opacity="0.9"
        ></path>
        <path
          d="M170.1 111.56a6.28 6.28 0 1 1-6.27-6.28 6.28 6.28 0 0 1 6.27 6.28"
          opacity="0.1"
          style={{ isolation: 'isolate' }}
        ></path>
        <text
          fill="#fff"
          fontFamily="Montserrat-Medium, Montserrat"
          fontSize="7.278"
          fontWeight="500"
          transform="translate(161.57 113.7)"
        >
          $
        </text>
        <path
          d="M163.76 104.48a9 9 0 0 1-.36 1.73 9.68 9.68 0 0 1-6.56 6.43 6.4 6.4 0 0 1-.09-1.08 7.07 7.07 0 0 1 7.01-7.08"
          opacity="0.1"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#fff"
          d="M163.83 100.94a9.67 9.67 0 1 1-9.66-9.66 9.64 9.64 0 0 1 9.66 9.66"
          opacity="0.9"
        ></path>
        <path
          d="M162.73 100.94a8.57 8.57 0 1 1-8.57-8.57 8.57 8.57 0 0 1 8.57 8.57"
          opacity="0.1"
          style={{ isolation: 'isolate' }}
        ></path>
        <text
          fill="#fff"
          fontFamily="Montserrat-Medium, Montserrat"
          fontSize="9.935"
          fontWeight="500"
          transform="translate(151.08 103.86)"
        >
          $
        </text>
        <path
          d="M163.83 100.94a9.6 9.6 0 0 1-.43 2.85 12.16 12.16 0 0 1-5.76-11.87 9.69 9.69 0 0 1 6.19 9.02"
          opacity="0.1"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#fff"
          d="M182.46 91.2a12.16 12.16 0 1 1-12.16-12.15 12.15 12.15 0 0 1 12.16 12.15"
          opacity="0.9"
        ></path>
        <path
          d="M181.09 91.2a10.79 10.79 0 1 1-10.79-10.78 10.78 10.78 0 0 1 10.79 10.78"
          opacity="0.1"
          style={{ isolation: 'isolate' }}
        ></path>
        <text
          fill="#fff"
          fontFamily="Montserrat-Medium, Montserrat"
          fontSize="12.498"
          fontWeight="500"
          transform="translate(166.42 94.87)"
        >
          $
        </text>
      </g>
      <g id="freepik--Cabinet--inject-1">
        <path fill="#0E70EB" d="M344.65 217.48h85.7v198.41h-85.7z"></path>
        <path
          fill="#fff"
          d="M344.65 217.48h85.7v198.41h-85.7z"
          opacity="0.5"
        ></path>
        <path
          fill="#fff"
          d="M344.65 217.48v198.41h48.89V217.48Zm45.6 191.41h-42.44v-34.95h42.44Zm0-38.21h-42.44v-34.95h42.44Zm0-38.22h-42.44v-34.95h42.44Zm0-38.21h-42.44V259.3h42.44Zm0-38.22h-42.44v-34.95h42.44Z"
          opacity="0.2"
        ></path>
        <path
          d="M347.81 259.3h42.44v19.67h-42.44zM390.25 290.26l-45.6 33.37-.41-31.86z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="M361.56 236.53a1 1 0 0 0-1 .95v3.61h1v-.72a1 1 0 0 1 .95-1h10.3a1 1 0 0 1 .95 1v.72h1v-3.61a1 1 0 0 0-1-.95Z"
        ></path>
        <path
          fill="#fff"
          d="M361.57 228.85h12.31v5.41h-12.31z"
          opacity="0.2"
        ></path>
        <path
          fill="#0E70EB"
          d="M361.56 313a1 1 0 0 0-1 1v3.62h1v-.73a1 1 0 0 1 .95-1h10.3a1 1 0 0 1 .95 1v.73h1V314a1 1 0 0 0-1-1Z"
        ></path>
        <path
          fill="#fff"
          d="M361.57 305.36h12.31v5.41h-12.31z"
          opacity="0.2"
        ></path>
        <path
          fill="#0E70EB"
          d="M361.56 351a1 1 0 0 0-1 .95v3.61h1v-.72a1 1 0 0 1 .95-1h10.3a1 1 0 0 1 .95 1v.72h1V352a1 1 0 0 0-1-.95Z"
        ></path>
        <path
          fill="#fff"
          d="M361.57 343.36h12.31v5.41h-12.31z"
          opacity="0.2"
        ></path>
        <path
          fill="#0E70EB"
          d="M361.56 388.42a1 1 0 0 0-1 1V393h1v-.73a1 1 0 0 1 .95-.95h10.3a1 1 0 0 1 .95.95v.73h1v-3.61a1 1 0 0 0-1-1Z"
        ></path>
        <path
          fill="#fff"
          d="M361.57 380.75h12.31v5.41h-12.31z"
          opacity="0.2"
        ></path>
        <path
          fill="#0E70EB"
          d="M390.25 263.64v23.49h-32.82v-21.92a1.55 1.55 0 0 1 1.57-1.57h17a1.57 1.57 0 0 0 1.46-1l.48-1.25v-.06a.64.64 0 0 1 .61-.41h10.2a.64.64 0 0 1 .61.41Z"
        ></path>
        <path
          d="M387.5 264.1v23h-30.07v-21.89a1.57 1.57 0 0 1 .45-1.11h15.35a1.54 1.54 0 0 0 1.11-.46H376a1.57 1.57 0 0 0 1.46-1l.48-1.25H386a.65.65 0 0 1 .62.42Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="M385.5 265.28v23.5h-32.81v-21.92a1.55 1.55 0 0 1 .44-1.11 1.6 1.6 0 0 1 1.13-.47h17a1.55 1.55 0 0 0 1.45-1l.48-1.25a.67.67 0 0 1 .62-.41H384a.67.67 0 0 1 .62.41Z"
        ></path>
        <path
          d="M382.75 265.75v23h-30.06v-21.89a1.55 1.55 0 0 1 .44-1.11h15.36a1.53 1.53 0 0 0 1.11-.47h1.65a1.55 1.55 0 0 0 1.45-1l.48-1.25h8.07a.68.68 0 0 1 .63.43Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="M380.76 266.93v23.5h-32.82V268.5a1.55 1.55 0 0 1 .45-1.1 1.57 1.57 0 0 1 1.12-.47h17a1.56 1.56 0 0 0 1.46-1l.48-1.25v-.05a.65.65 0 0 1 .61-.42h10.2a.65.65 0 0 1 .61.42Z"
        ></path>
        <path
          d="M378 267.4v23h-30.06v-21.9a1.55 1.55 0 0 1 .45-1.1h15.35a1.6 1.6 0 0 0 1.12-.47h1.64a1.56 1.56 0 0 0 1.46-1l.48-1.25h8.07a.66.66 0 0 1 .62.43Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="M376 268.58v23.5h-32.8v-21.93a1.5 1.5 0 0 1 .45-1.1 1.55 1.55 0 0 1 1.12-.47h17a1.56 1.56 0 0 0 1.45-1l.48-1.25v-.05a.68.68 0 0 1 .62-.42h10.19a.65.65 0 0 1 .62.42Z"
        ></path>
        <path
          d="M373.26 269.05v23H343.2v-21.9a1.5 1.5 0 0 1 .45-1.1H359a1.57 1.57 0 0 0 1.11-.47h1.65a1.56 1.56 0 0 0 1.45-1l.48-1.25h8.08a.66.66 0 0 1 .62.43Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="M371.27 270.23v23.49h-32.82V271.8a1.53 1.53 0 0 1 .45-1.1 1.58 1.58 0 0 1 1.13-.47h17a1.57 1.57 0 0 0 1.46-1L359 268v-.05a.65.65 0 0 1 .61-.42h10.2a.65.65 0 0 1 .61.42Z"
        ></path>
        <path
          d="M368.52 270.7v23h-30.07v-21.9a1.53 1.53 0 0 1 .45-1.1h15.35a1.57 1.57 0 0 0 1.12-.47H357a1.57 1.57 0 0 0 1.46-1L359 268h8a.68.68 0 0 1 .63.43Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="m361.27 281.33 28.98-10.3v18.19l-25.96 10.52z"
        ></path>
        <path
          fill="#fff"
          d="m361.27 281.33 28.98-10.3v18.19l-25.96 10.52z"
          opacity="0.5"
        ></path>
        <path
          fill="#0E70EB"
          d="m322.74 266.08 4.54-1.06h39.41l1.79 35.56-1.79.41z"
        ></path>
        <path
          fill="#0E70EB"
          d="M366.69 300.99h-42.44l-1.51-34.91h42.44z"
        ></path>
        <path
          fill="#fff"
          d="M366.69 300.99h-42.44l-1.51-34.91h42.44z"
          opacity="0.5"
        ></path>
        <path
          fill="#fff"
          d="m366.69 265.02-1.51 1.06h-42.44l4.54-1.06z"
          opacity="0.7"
        ></path>
        <path
          fill="#fff"
          d="m366.69 265.02 1.79 35.56-1.79.41-1.51-34.91z"
          opacity="0.4"
        ></path>
        <path
          fill="#0E70EB"
          d="M337.52 282.19a.91.91 0 0 0-.91 1l.19 3.66h1v-.74a.9.9 0 0 1 .9-1H349a1 1 0 0 1 1 1v.74h1l-.18-3.66a1 1 0 0 0-1-1Z"
        ></path>
        <path
          fill="#fff"
          d="M349.72 279.89h-12.31l-.28-5.48h12.31z"
          opacity="0.2"
        ></path>
      </g>
      <g id="freepik--Calculator--inject-1">
        <rect
          width="111.04"
          height="171.24"
          x="64"
          y="157.59"
          fill="#263238"
          rx="7.53"
        ></rect>
        <path
          fill="#fff"
          d="M64 203.33V321a7.84 7.84 0 0 0 7.85 7.84h95.34A7.85 7.85 0 0 0 175 321V203.33Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <rect
          width="18.13"
          height="11.61"
          x="74.63"
          y="237.46"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="98.52"
          y="237.46"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="122.42"
          y="237.46"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="146.31"
          y="237.46"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="146.31"
          y="209.22"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="122"
          y="209.22"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="10.84"
          height="6.4"
          x="74.6"
          y="225.89"
          fill="#fff"
          opacity="0.3"
          rx="1.22"
          style={{ isolation: 'isolate' }}
        ></rect>
        <rect
          width="10.84"
          height="6.4"
          x="90.4"
          y="225.89"
          fill="#fff"
          opacity="0.3"
          rx="1.22"
          style={{ isolation: 'isolate' }}
        ></rect>
        <rect
          width="10.84"
          height="6.4"
          x="106.2"
          y="225.89"
          fill="#fff"
          opacity="0.3"
          rx="1.22"
          style={{ isolation: 'isolate' }}
        ></rect>
        <rect
          width="10.84"
          height="6.4"
          x="122"
          y="225.89"
          fill="#fff"
          opacity="0.3"
          rx="1.22"
          style={{ isolation: 'isolate' }}
        ></rect>
        <rect
          width="10.84"
          height="6.4"
          x="137.8"
          y="225.89"
          fill="#fff"
          opacity="0.3"
          rx="1.22"
          style={{ isolation: 'isolate' }}
        ></rect>
        <rect
          width="10.84"
          height="6.4"
          x="153.6"
          y="225.89"
          fill="#fff"
          opacity="0.3"
          rx="1.22"
          style={{ isolation: 'isolate' }}
        ></rect>
        <path
          d="M74.6 209.22h5.42v11.61H74.6zM80.98 209.22h5.42v11.61h-5.42zM87.37 209.22h5.42v11.61h-5.42zM93.75 209.22h5.42v11.61h-5.42zM100.14 209.22h5.42v11.61h-5.42zM106.53 209.22h5.42v11.61h-5.42z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <rect
          width="18.13"
          height="11.61"
          x="74.63"
          y="253.61"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="98.52"
          y="253.61"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="122.42"
          y="253.61"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="146.31"
          y="253.61"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="74.63"
          y="269.75"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="98.52"
          y="269.75"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="122.42"
          y="269.75"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="146.31"
          y="269.75"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="74.63"
          y="285.9"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="98.52"
          y="285.9"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="122.42"
          y="285.9"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="74.63"
          y="302.04"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="98.52"
          y="302.04"
          fill="#263238"
          rx="1.22"
        ></rect>
        <rect
          width="18.13"
          height="11.61"
          x="122.42"
          y="302.04"
          fill="#263238"
          rx="1.22"
        ></rect>
        <path
          fill="#263238"
          d="M163.17 285.9h-15.59a1.26 1.26 0 0 0-1.27 1.26v25.22a1.27 1.27 0 0 0 1.27 1.27h15.59a1.27 1.27 0 0 0 1.27-1.27v-25.22a1.26 1.26 0 0 0-1.27-1.26"
        ></path>
        <path
          fill="#fff"
          d="M74.6 172.43h89.84v22.07H74.6z"
          opacity="0.4"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#263238"
          d="M94.81 192.24v1.42H94v-1.42a5 5 0 0 1-3-1.08l.46-1a4.33 4.33 0 0 0 2.58 1v-2.9c-1.38-.33-2.83-.77-2.83-2.47 0-1.24.89-2.31 2.83-2.47v-1.43h.79v1.42a4.94 4.94 0 0 1 2.54.76l-.41 1a4.4 4.4 0 0 0-2.13-.7v2.91c1.4.35 2.9.76 2.9 2.47-.02 1.25-.94 2.33-2.92 2.49M94 187.1v-2.7c-1.12.14-1.6.7-1.6 1.36s.72 1.1 1.6 1.34m2.47 2.75c0-.8-.75-1.12-1.68-1.37v2.69c1.21-.11 1.7-.65 1.7-1.32ZM101.41 183.41v8.75h-1.23v-7.66h-2v-1.09ZM109.31 189.58c0 1.48-1.09 2.68-3.31 2.68a4.92 4.92 0 0 1-3.21-1.07l.58-1a3.9 3.9 0 0 0 2.63.93c1.31 0 2.06-.59 2.06-1.54s-.66-1.53-2.16-1.53h-.7v-.87l2.2-2.7h-4.21v-1.09H109v.85l-2.28 2.83c1.7.18 2.59 1.16 2.59 2.51M110.45 191.37a.84.84 0 0 1 .85-.85.82.82 0 0 1 .82.85.83.83 0 0 1-.82.86.85.85 0 0 1-.85-.86M119.42 189.58c0 1.48-1.09 2.68-3.31 2.68a4.92 4.92 0 0 1-3.21-1.07l.58-1a3.9 3.9 0 0 0 2.63.93c1.31 0 2.06-.59 2.06-1.54s-.66-1.53-2.16-1.53h-.7v-.87l2.2-2.7h-4.21v-1.09h5.77v.85l-2.28 2.83c1.74.18 2.63 1.16 2.63 2.51M127.09 187.67c0 3-1.68 4.59-4.13 4.59a4.2 4.2 0 0 1-2.17-.52l.47-1a3.1 3.1 0 0 0 1.69.41c1.77 0 2.89-1.11 2.89-3.29v-.32a2.91 2.91 0 0 1-2.52 1.15 2.69 2.69 0 0 1-3-2.65 2.81 2.81 0 0 1 3.08-2.76c2.37.03 3.69 1.61 3.69 4.39m-1.53-1.67c0-.9-.73-1.69-2.09-1.69a1.72 1.72 0 0 0-1.92 1.7c0 1 .76 1.69 2 1.69a1.83 1.83 0 0 0 2.01-1.7M134.41 191.07v1.09h-6.29v-.85l3.56-3.44c.93-.9 1.1-1.45 1.1-2 0-.9-.64-1.45-1.86-1.45a2.75 2.75 0 0 0-2.24 1l-.84-.73a4 4 0 0 1 3.19-1.33c1.83 0 3 .94 3 2.44a3.54 3.54 0 0 1-1.44 2.75l-2.67 2.57ZM135.53 191.37a.84.84 0 0 1 .85-.85.83.83 0 0 1 .83.85.83.83 0 0 1-.83.86.85.85 0 0 1-.85-.86M138.25 187.78c0-2.84 1.52-4.47 3.57-4.47s3.56 1.63 3.56 4.47-1.53 4.48-3.56 4.48-3.57-1.63-3.57-4.48m5.88 0c0-2.23-.95-3.36-2.31-3.36s-2.33 1.13-2.33 3.36.95 3.36 2.33 3.36 2.31-1.14 2.31-3.36M146.58 187.78c0-2.84 1.53-4.47 3.57-4.47s3.56 1.63 3.56 4.47-1.52 4.48-3.56 4.48-3.57-1.63-3.57-4.48m5.88 0c0-2.23-.94-3.36-2.31-3.36s-2.32 1.13-2.32 3.36.95 3.36 2.32 3.36 2.31-1.14 2.31-3.36M154.92 187.78c0-2.84 1.52-4.47 3.57-4.47s3.56 1.63 3.56 4.47-1.52 4.48-3.56 4.48-3.57-1.63-3.57-4.48m5.88 0c0-2.23-1-3.36-2.31-3.36s-2.32 1.13-2.32 3.36 1 3.36 2.32 3.36 2.31-1.14 2.31-3.36"
        ></path>
      </g>
      <g id="freepik--character-1--inject-1">
        <path fill="#0E70EB" d="M207.32 328.46h58.91v27.52h-58.91z"></path>
        <path
          fill="#fff"
          d="M207.32 328.46h58.91v27.52h-58.91z"
          opacity="0.6"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          d="M266.23 332.58h-42.15l42.15 1.23zM216.12 336.66l39-.47-39 1.7zM266.23 342c-1 .06-40.91.89-40.91.89l40.91 1.56ZM216.12 347.84l31.04.67-31.04.68zM266.23 351.04l-30.06 1.1h30.06z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="M216.12 329.69v25.05h52.73v2.22H130.69v-29.49h138.16v2.22z"
        ></path>
        <path
          fill="#fff"
          d="M216.12 329.69v25.05h52.73v2.22H130.69v-29.49h138.16v2.22z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          d="M216.12 329.69v25.05h52.73v2.22h-56.61v-29.49h56.61v2.22z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#fff"
          d="M158.16 337.21h44.16v10.01h-44.16z"
          opacity="0.6"
          style={{ isolation: 'isolate' }}
        ></path>
        <circle
          cx="146.02"
          cy="342.21"
          r="5.99"
          fill="#fff"
          opacity="0.6"
          style={{ isolation: 'isolate' }}
        ></circle>
        <path
          d="M150.25 343.5a4.42 4.42 0 1 1-2.94-5.52 4.41 4.41 0 0 1 2.94 5.52"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path fill="#0E70EB" d="M218.77 357.94h58.91v27.52h-58.91z"></path>
        <path
          fill="#fff"
          d="M218.77 357.94h58.91v27.52h-58.91z"
          opacity="0.6"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          d="M277.68 362.06h-42.14l42.14 1.24zM227.57 366.14l39.01-.47-39.01 1.71zM277.68 371.48c-.94.06-40.91.88-40.91.88l40.91 1.57ZM227.57 377.33l31.04.66-31.04.69zM277.68 380.52l-30.06 1.1h30.06z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#263238"
          d="M227.57 359.18v25.04h52.73v2.22H142.15v-29.48H280.3v2.22z"
        ></path>
        <path
          d="M227.57 359.18v25.04h52.73v2.22h-56.61v-29.48h56.61v2.22z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#fff"
          d="M169.62 366.69h44.16v10.01h-44.16zM163.46 371.7a6 6 0 1 1-6-6 6 6 0 0 1 6 6"
          opacity="0.6"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          d="M161.7 373a4.42 4.42 0 1 1-2.94-5.52 4.43 4.43 0 0 1 2.94 5.52"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path fill="#0E70EB" d="M210.57 387.39h58.91v27.52h-58.91z"></path>
        <path
          fill="#fff"
          d="M210.57 387.39h58.91v27.52h-58.91z"
          opacity="0.6"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          d="M269.48 391.51h-42.14l42.14 1.24zM219.37 395.6l39-.48-39 1.71zM269.48 400.93c-.94.06-40.91.88-40.91.88l40.91 1.57ZM219.37 406.78l31.04.66-31.04.69zM269.48 409.97l-30.06 1.1h30.06z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="M219.37 388.63v25.04h52.73v2.22H133.94v-29.48H272.1v2.22z"
        ></path>
        <path
          d="M219.37 388.63v25.04h52.73v2.22h-56.61v-29.48h56.61v2.22z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#fff"
          d="M161.41 396.14h44.16v10.01h-44.16zM155.26 401.15a6 6 0 1 1-6-6 6 6 0 0 1 6 6"
          opacity="0.6"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          d="M153.5 402.44a4.42 4.42 0 1 1-2.94-5.52 4.43 4.43 0 0 1 2.94 5.52"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <g id="freepik--group--inject-1">
          <path
            fill="#ff8b7b"
            d="M197.71 257.61c-.25 4.78-.66 9.48-1.26 14.23-.29 2.37-.64 4.75-1.06 7.16-.22 1.21-.44 2.42-.74 3.68-.13.61-.33 1.3-.5 1.95-.08.32-.23.74-.35 1.1l-.2.57-.06.16-.13.32c-.1.22-.2.42-.29.58a8 8 0 0 1-1.14 1.53 11 11 0 0 1-1 1 18 18 0 0 1-1.87 1.35 37 37 0 0 1-3.48 1.91c-2.29 1.11-4.55 2-6.83 2.84A119 119 0 0 1 165 300a2.54 2.54 0 0 1-1.71-4.74h.05c4.14-2.07 8.33-4.17 12.37-6.3 2-1.07 4-2.18 5.83-3.32a28 28 0 0 0 2.52-1.74 8 8 0 0 0 .92-.81 3 3 0 0 0 .23-.26c0-.06 0-.07-.11.11l-.1.18-.05.12.06-.28c0-.2.09-.33.13-.59.08-.5.18-.94.25-1.49.15-1 .29-2.15.42-3.26.23-2.24.43-4.52.64-6.81l1.1-13.81a5.09 5.09 0 0 1 10.16.67Z"
          ></path>
          <path
            fill="#ff8b7b"
            d="m164.37 294.27-6.79.38 2.72 7.69s6.1-1.08 6-4.42Z"
          ></path>
          <path
            fill="#ff8b7b"
            d="m152.83 299.88 1.4 2.53a2.36 2.36 0 0 0 2.86 1.08l3.21-1.15-2.72-7.69-3.79 2a2.36 2.36 0 0 0-.96 3.23"
          ></path>
          <path
            fill="#0E70EB"
            d="M184.23 252.91c9.74.82 15.78-.21 14.79 10.37s-2.11 14.19-2.11 14.19h-12.24S183 258.11 183 256.28a6.2 6.2 0 0 1 1.23-3.37"
          ></path>
          <path
            fill="#fff"
            d="M199 263.29c-.07.82-.14 1.6-.22 2.34-.44 4.09-.87 6.94-1.23 8.82a29 29 0 0 1-.66 3h-12.22s-.06-.8-.17-2.08c-.43-5-1.46-17.65-1.46-19.11a6.27 6.27 0 0 1 1.19-3.38c9.77.86 15.77-.18 14.77 10.41"
            opacity="0.7"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#0E70EB"
            d="m184.11 275.42 15.76-1.12-2.82 5.76h-12.94z"
          ></path>
          <path
            fill="#0E70EB"
            d="m199.87 274.29-2.82 5.77H184.1v-4.64l.4-.03 6.66-.47 6.41-.47z"
          ></path>
          <path
            fill="#fff"
            d="m199.87 274.29-2.82 5.77H184.1v-4.64l.4-.03 6.66-.47 6.41-.47z"
            opacity="0.6"
          ></path>
          <path
            d="m199.87 274.29-2.82 5.77h-2.32a7.7 7.7 0 0 1-2.42-2.59 12.3 12.3 0 0 1-1.15-2.55c-2.15-6.28-.93-15.09-.93-15.09 3.13.65 6.17 2.94 8.57 5.8-.44 4.09-.87 6.94-1.23 8.82Z"
            opacity="0.2"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#e4897b"
            d="m189.95 400.12-7.55.48-5.95-14 7.55-.48z"
          ></path>
          <path
            d="m184 386.12-7.55.48 3.08 7.22 7.54-.48z"
            opacity="0.2"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#263238"
            d="m179.56 398.33 7.48-3.55a.62.62 0 0 1 .73.18l3.81 4.91a1 1 0 0 1-.19 1.41 1 1 0 0 1-.19.11c-2.44 1.11-4.27 1.8-7.31 3.24-1.88.89-7.43 3.76-10 5s-4.13-1.17-3.19-1.91c4.26-3.29 7.16-6.41 8-8.5a1.66 1.66 0 0 1 .86-.89"
          ></path>
          <path
            fill="#0E70EB"
            d="M178 400.38a2.05 2.05 0 0 1-1.33.25 1 1 0 0 1-.67-.63.49.49 0 0 1 .05-.53c.52-.68 3.09-.4 3.37-.36a.15.15 0 0 1 .14.11.18.18 0 0 1-.05.18 8.6 8.6 0 0 1-1.51.98m-1.52-.84a.4.4 0 0 0-.17.12s-.06.1 0 .22a.65.65 0 0 0 .44.43 3.27 3.27 0 0 0 2.25-.93 6.4 6.4 0 0 0-2.49.16ZM196.35 291.88c0-7.13-1.14-28.9-12.12-39a32.4 32.4 0 0 1 6.83-5.63 41.3 41.3 0 0 1 18.17-6.25c4.36-.44 5.17-.26 10.61.9 0 0 12.45 14.87 13.34 50Z"
          ></path>
          <path
            fill="#fff"
            d="M233.17 291.88h-36.82c0-1.08 0-2.49-.13-4.14a94 94 0 0 0-1.13-10.55c-1.44-8.6-4.47-18.42-10.86-24.27a32.3 32.3 0 0 1 6.82-5.64 41.5 41.5 0 0 1 18.18-6.28c4.36-.44 5.17-.26 10.61.9a36 36 0 0 1 3.59 5.8A67 67 0 0 1 227 256c.5 1.36 1 2.83 1.46 4.43a103 103 0 0 1 3.24 14.56 137 137 0 0 1 1.47 16.89"
            opacity="0.7"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#0E70EB"
            d="M179.51 399.41h-.08c-.79-.05-2.67-.82-2.85-1.53a.53.53 0 0 1 .29-.61.9.9 0 0 1 .71-.1c1 .24 2 1.94 2 2a.15.15 0 0 1 0 .17.11.11 0 0 1-.07.07m-2.43-1.91h-.07c-.19.09-.15.21-.14.25.11.44 1.38 1.09 2.24 1.27a3.8 3.8 0 0 0-1.64-1.58.53.53 0 0 0-.39.06"
          ></path>
          <path
            fill="#263238"
            d="m234.31 301.52-1.25-14.72-36.77 2.59-1.63 12.36s-43-1.69-48.27 9.78c-8.1 17.64 29.93 79.09 29.93 79.09l9.67-1.14s-21.35-60.62-18.65-63.14c1.86-1.74 41.42-1.34 41.42-1.34s28.06.1 25.55-23.48"
          ></path>
          <path
            fill="#fff"
            d="M208.76 325s-10.8-.11-21.38 0c-9.67.14-19.15.48-20 1.3-.27.25-.3 1-.15 2.28 1.37 11.51 18.77 60.9 18.77 60.9l-9.67 1.14s-38-61.45-29.92-79.09c5.26-11.47 48.27-9.77 48.27-9.77l1.63-12.37 36.77-2.6 1.25 14.73c2.48 23.59-25.57 23.48-25.57 23.48"
            opacity="0.4"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#0E70EB"
            d="m175.52 392.85 12.21-1.95-1.17-3.32-13.28 2.77z"
          ></path>
          <path
            fill="#fff"
            d="m175.52 392.85 12.21-1.95-1.17-3.32-13.28 2.77z"
            opacity="0.5"
          ></path>
          <path
            fill="#263238"
            d="m220.02 288.58.2 4.7-23.86-.11-.06-3.46zM221.4 288.51l11.84-.56.25 5.38-12.09-.05z"
          ></path>
          <path
            fill="#fff"
            d="m203.61 293.33 4.63.23a.75.75 0 0 0 .84-.7v-3.31a.76.76 0 0 0-.84-.71l-4.63.23a.71.71 0 0 0-.67.69v2.89a.69.69 0 0 0 .67.68"
          ></path>
          <path
            fill="#e4897b"
            d="m205.16 400.84-7.56-.37-4.34-14.58 7.55.37z"
          ></path>
          <path
            d="m200.81 386.26-7.55-.37 2.24 7.52 7.56.37z"
            opacity="0.2"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#263238"
            d="m196.52 399.41 7.33-3.84a.6.6 0 0 1 .74.15l4 4.75a1 1 0 0 1-.14 1.42.7.7 0 0 1-.18.12c-2.4 1.2-4.2 2-7.18 3.52-1.84 1-7.28 4.05-9.82 5.37s-4.17-1-3.26-1.78c4.13-3.45 6.9-6.68 7.69-8.8a1.63 1.63 0 0 1 .82-.91"
          ></path>
          <path
            fill="#0E70EB"
            d="M195.07 401.51a2 2 0 0 1-1.32.3 1 1 0 0 1-.7-.61.49.49 0 0 1 0-.53c.48-.7 3.06-.52 3.35-.49a.15.15 0 0 1 .14.1.17.17 0 0 1 0 .18 8 8 0 0 1-1.47 1.05m-1.55-.78a.37.37 0 0 0-.17.13s0 .1 0 .22a.65.65 0 0 0 .46.41 3.3 3.3 0 0 0 2.21-1 6.6 6.6 0 0 0-2.5.24"
          ></path>
          <path
            fill="#0E70EB"
            d="M196.5 400.49h-.07c-.79 0-2.7-.71-2.91-1.41a.53.53 0 0 1 .27-.62.87.87 0 0 1 .7-.13c1 .2 2 1.86 2.1 1.94a.17.17 0 0 1 0 .17.13.13 0 0 1-.09.05m-2.5-1.82h-.07c-.19.09-.14.21-.13.25.13.43 1.42 1 2.29 1.18a3.9 3.9 0 0 0-1.7-1.51.52.52 0 0 0-.39.08M192.23 391.18l12.31 1.13-.31-3.51-13.56-.61z"
          ></path>
          <path
            fill="#fff"
            d="m192.23 391.18 12.31 1.13-.31-3.51-13.56-.61z"
            opacity="0.5"
          ></path>
          <path
            d="M187.38 325c-9.67.14-19.15.48-20 1.3-.27.25-.3 1-.15 2.28-6.61-22 26.73-22 26.73-22 2.96 4.98-.88 12.68-6.58 18.42"
            opacity="0.2"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#263238"
            d="M233.18 296.73s5.43 18.6-3.35 26.81S193 328 193 328l10 61.86h-10.72s-26.08-59.06-20.2-73.47S218.94 305 218.94 305Z"
          ></path>
          <path
            fill="#fff"
            d="M233.18 296.73s5.43 18.6-3.35 26.81S193 328 193 328l10 61.86h-10.72s-26.08-59.06-20.2-73.47S218.94 305 218.94 305Z"
            opacity="0.4"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#0E70EB"
            d="M200.16 241.25c5-1.63 12.11 0 12.11 0l-6.84 12.95-5-2.53-1.79 3.39s-5.41-5.26-4.68-7.87c.67-2.31 6.2-5.94 6.2-5.94"
          ></path>
          <path
            fill="#e4897b"
            d="M195.12 246.27a8.6 8.6 0 0 1-1.13.92 7.9 7.9 0 0 0 8.09 3.55c5.61-.89 7.23-9.27 7.23-9.27s-3.66 0-5.29-.71-5-5.77-5-5.77l-1 .88-6.36 5.49s4.54 2.59 4.43 3.56a2.52 2.52 0 0 1-.97 1.35"
          ></path>
          <path
            d="M231.73 274.94c-5.69 12.66-21.28 14.61-19.46 11.86 2-3.06 4.19-24.49 4.19-24.49s7-2.87 12-1.93a103 103 0 0 1 3.27 14.56M196 244.92a2.52 2.52 0 0 1-.91 1.35c4.76-1 3.36-10.37 3.36-10.37h-.52l-6.36 5.49s4.57 2.61 4.43 3.53"
            opacity="0.2"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#263238"
            d="M177.11 225.55s-.11 7.82 5.32 10.73 3.07-14.42 3.07-14.42Z"
          ></path>
          <path
            fill="#e4897b"
            d="M180.8 239.5a22 22 0 0 0 1.19 2.35c.14.22.27.43.42.63l.15.19a9.42 9.42 0 0 0 6 3.65 9 9 0 0 0 1.14.13 8.44 8.44 0 0 0 8-4.42 1.7 1.7 0 0 0 .17-.29c2.23-4.32.95-8.09-.68-14.65a9.27 9.27 0 0 0-14.93-5c-4.87 3.91-3.9 11.91-1.46 17.41"
          ></path>
          <path
            fill="#263238"
            d="M187.88 232a.85.85 0 0 1-.32 1.14c-.35.11-.76-.24-.92-.76s0-1 .32-1.14.75.2.92.76M182 233.83a.85.85 0 0 1-.32 1.14c-.34.11-.76-.24-.92-.76s0-1 .32-1.14.71.26.92.76"
          ></path>
          <path
            fill="#de5753"
            d="M183.92 233.49a19.9 19.9 0 0 1-1.1 5.28 3.22 3.22 0 0 0 2.67-.32Z"
          ></path>
          <path
            fill="#263238"
            d="M188.5 228.17a.35.35 0 0 1-.34 0 2.62 2.62 0 0 0-2.33 0 .32.32 0 1 1-.33-.55 3.21 3.21 0 0 1 2.94 0 .33.33 0 0 1 .16.43.4.4 0 0 1-.1.12M187 240.48a5 5 0 0 0 2-4.12.17.17 0 0 0-.19-.16.16.16 0 0 0-.15.18 4.74 4.74 0 0 1-1.86 3.82.16.16 0 0 0 0 .23.16.16 0 0 0 .23 0ZM178.67 232a.27.27 0 0 1-.23-.48 3.21 3.21 0 0 1 2.71-1.17.31.31 0 0 1 .27.36.33.33 0 0 1-.36.28 2.59 2.59 0 0 0-2.13 1 .3.3 0 0 1-.26.01M200.74 236.82a1.4 1.4 0 0 1-2.26-.91c-.23-2.13-.85-3.94-1.4-3.95-1 0-.73 1-.73 1-2.25-1-4.61-4.41-4.31-7.08a2.39 2.39 0 0 0-3.58-2.21s6.55-4.73 8.42-3.3 4.39 6.22 4.42 12.34a13 13 0 0 1-.56 4.11"
          ></path>
          <path
            fill="#e4897b"
            d="M201.57 231.5a6.45 6.45 0 0 1-2.55 4.2c-1.82 1.32-3.51-.12-3.66-2.25-.12-1.9.65-4.93 2.81-5.39a2.87 2.87 0 0 1 3.4 3.44"
          ></path>
          <path
            fill="#263238"
            d="M191.6 222.63s-10.23 7.67-15.86 4.63 0-9.37 0-9.37.14 2.83 2 2.26a2.71 2.71 0 0 1 1.47-3.8s-.54 2 1.46 2 4.61-3.38 10.13-3.24 9.48 5.15 7.9 8.58-7.1-1.06-7.1-1.06"
          ></path>
          <path
            fill="#0E70EB"
            d="m207 240.26-6.58 10.68-5.81-5.34s-3 4.18 3.82 10.68l2-4.15 5.56 2.93 6.2-13.81Z"
          ></path>
          <path
            fill="#fff"
            d="m207 240.26-6.58 10.68-5.81-5.34s-3 4.18 3.82 10.68l2-4.15 5.56 2.93 6.2-13.81Z"
            opacity="0.6"
          ></path>
          <path
            fill="#ff8b7b"
            d="M228.9 258.59c-.06 4.54-.3 9-.8 13.49-.23 2.26-.54 4.51-1 6.86-.1.59-.24 1.2-.37 1.79s-.32 1.26-.49 1.89l-.36 1.07-.2.57c-.09.2-.17.4-.27.6l-.27.49a9.7 9.7 0 0 1-2 2.28 22 22 0 0 1-3.41 2.26c-1.09.6-2.16 1.12-3.23 1.61-2.14.95-4.26 1.79-6.4 2.54a118 118 0 0 1-13 3.78 2.54 2.54 0 0 1-1.71-4.75c3.89-1.93 7.81-3.91 11.62-5.89 1.89-1 3.78-2 5.54-3.09.89-.53 1.75-1.06 2.54-1.61a14 14 0 0 0 2-1.58c.2-.19.32-.42.14-.19l-.07.13a.8.8 0 0 0-.1.21.9.9 0 0 1 0-.22l.11-.5.21-1.34.17-1.47c.24-2 .34-4.14.48-6.26l.62-12.89v-.06a5.09 5.09 0 0 1 10.18.3Z"
          ></path>
          <path
            fill="#ff8b7b"
            d="m196.53 292.05-6.79.38 2.72 7.69s6.11-1.09 6-4.42Z"
          ></path>
          <path
            fill="#ff8b7b"
            d="m185 297.66 1.41 2.53a2.35 2.35 0 0 0 2.85 1.08l3.21-1.15-2.72-7.69-3.79 2a2.36 2.36 0 0 0-.96 3.23"
          ></path>
          <path
            fill="#0E70EB"
            d="M218.91 241.7c9.74.82 12.19 8.77 11.21 19.36s-1 14.19-1 14.19h-12.29s-.56-19.36-.56-21.19 2.64-12.36 2.64-12.36"
          ></path>
          <path
            fill="#fff"
            d="M218.91 241.7c9.74.82 12.19 8.77 11.21 19.36s-1 14.19-1 14.19h-12.29s-.56-19.36-.56-21.19 2.64-12.36 2.64-12.36"
            opacity="0.7"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#0E70EB"
            d="m216.27 273.2 15.76-1.13-2.81 5.77h-12.95z"
          ></path>
          <path
            fill="#0E70EB"
            d="m216.27 273.2 15.76-1.13-2.81 5.77h-12.95z"
          ></path>
          <path
            fill="#fff"
            d="m216.27 273.2 15.76-1.13-2.81 5.77h-12.95z"
            opacity="0.6"
          ></path>
          <path
            fill="#0E70EB"
            d="M144.84 300.71v2.67c0 .68.8 1 1.48 1h53.33c.69 0 1.51-.28 1.51-1v-2.67Z"
          ></path>
          <path
            fill="#fff"
            d="M144.84 300.71v2.67c0 .68.8 1 1.48 1h53.33c.69 0 1.51-.28 1.51-1v-2.67Z"
            opacity="0.4"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            d="M144.84 300.71v2.67c0 .68.8 1 1.48 1h35.17c.69 0 1.5-.28 1.5-1v-2.67Z"
            opacity="0.2"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            fill="#0E70EB"
            d="m135.91 273 6.35 28.8a2.15 2.15 0 0 0 2.06 1.63H179a1.4 1.4 0 0 0 1.31-1.81L174 273.05a2 2 0 0 0-2.07-1.41h-34.71c-.93 0-1.51.42-1.31 1.36"
          ></path>
          <path
            fill="#fff"
            d="m135.91 273 6.35 28.8a2.15 2.15 0 0 0 2.06 1.63h33.5a1.41 1.41 0 0 0 1.32-1.81l-6.35-28.57a2 2 0 0 0-2.06-1.41h-33.51c-.93 0-1.51.42-1.31 1.36"
            opacity="0.4"
            style={{ isolation: 'isolate' }}
          ></path>
          <path
            d="M153 287.64c0 2.47 2.65 4.47 4.58 4.47s3.09-2 2.54-4.47-2.48-4.38-4.38-4.46c.55 2.47-.63 4.46-2.56 4.46Z"
            opacity="0.2"
            style={{ isolation: 'isolate' }}
          ></path>
        </g>
      </g>
      <g id="freepik--character-2--inject-1">
        <path
          fill="#b97864"
          d="m308.21 222.11 2.48 7.87c.82 2.63 1.63 5.25 2.48 7.84.42 1.29.85 2.57 1.31 3.8.22.62.44 1.23.67 1.79l.34.78.14.29a1 1 0 0 1 .06.13c-.08 0 .15.4.48.71a11 11 0 0 0 1.24 1c.95.7 2.12 1.44 3.18 2.15l-.89 3.86a16.3 16.3 0 0 1-4.71-.51 12 12 0 0 1-2.44-.91 8 8 0 0 1-2.64-2 6 6 0 0 1-.52-.74l-.37-.62c-.21-.37-.4-.74-.57-1.09-.35-.71-.66-1.38-1-2.06-.58-1.34-1.11-2.67-1.62-4-1-2.65-2-5.3-2.84-8s-1.72-5.32-2.49-8Z"
        ></path>
        <path
          fill="#0E70EB"
          d="M296.45 219.51c-1.29 3.34 7.57 16.76 7.57 16.76l10-5.51s-4.2-11.95-8.33-14c-3.53-1.76-7.6-1.51-9.24 2.75"
        ></path>
        <path
          fill="#fff"
          d="M296.45 219.51c-1.29 3.34 7.57 16.76 7.57 16.76l10-5.51s-4.2-11.95-8.33-14c-3.53-1.76-7.6-1.51-9.24 2.75"
          opacity="0.6"
        ></path>
        <path
          fill="#b97964"
          d="m270.87 394.52 4.12 2.42a78 78 0 0 1 6.25-7.41c1.19-1.26 2.44-2.66 3.74-4.16 2.61-3 5.43-6.4 8.38-10.07L296 372c10.3-13 21.43-28.18 25.59-38.48 1.3-3.2 1.93-5.91 1.65-7.95-.85-6.15-3.24-15.4-6-24.35-4.16-13.66-8.83-26.62-8.83-26.62L297 294s3.52 8.41 6.73 17.36c3.16 8.79 6 18.11 5 20.54-.1.24-.23.52-.38.81-1.9 4-7.18 12.91-13.18 22.79q-.9 1.5-1.83 3c-3.22 5.28-6.56 10.7-9.66 15.68-1.21 2-2.39 3.85-3.5 5.64-5.36 8.54-9.31 14.7-9.31 14.7"
        ></path>
        <path
          d="M296.25 372c-5.44 6.83-10.66 13-14.54 17.54-.55-2.78-1.12-6.06-1.56-9.65 4.49-7.2 10-16.09 15-24.33a94 94 0 0 0 1.1 16.44"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#b97964"
          d="M275.75 315.67c1.42 9.7 3.44 18.49 4.76 23.73.8 3.14 1.33 5 1.33 5a264 264 0 0 0 1.76 29.83c.43 3.9.9 7.65 1.38 11.13 1.79 12.9 3.68 22.15 3.68 22.15l4.89-.64-.19-31.58-.1-16.74-.13-22.78-.06-4-.23-17.32-.35-25.55-17-7.66c-2.32 9.76-1.49 22.76.26 34.43"
        ></path>
        <path
          d="M321.32 315.83c-4.35 3-10.23 4.81-14.25 5.78-.92-3.17-2.13-6.74-3.38-10.22C300.48 302.44 297 294 297 294l11.48-19.46s4.68 12.95 8.84 26.62c1.48 5.01 2.89 10.09 4 14.67M293 325.2c-6.38-.17-11.6-.6-15.83-1.14-.49-2.67-1-5.49-1.41-8.39-1.72-11.68-2.57-24.7-.28-34.4l17 7.66.35 25.55Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#263238"
          d="M322.14 314.14c-10.65 6.26-42 8.91-42 8.91L275 308.64l.56 14.26h-1.52s-11.45-38.75 3.76-64.14l27.25-2.1 3 14s7.69 20.15 14.09 43.48"
        ></path>
        <path
          fill="#2e353a"
          d="M302.16 413.79a7.9 7.9 0 0 0-2.61-1s-3-2.24-5.4-9.94l-3.58-.41a3 3 0 0 0-3 1.68 1.6 1.6 0 0 0-.16.48 21 21 0 0 0 0 2.61 74 74 0 0 0 1.18 8.66l.63-.09-.53-5.47c-.17-1.85 1.55.11 2.24 2s1.84 3.92 5.9 3.44c4.76-.51 6.69-.98 5.33-1.96"
        ></path>
        <path
          fill="#b97964"
          d="M293.16 400.14s1.28 3.49 3 7.32a16.7 16.7 0 0 0 3.41 5.35s-3 1-4.55-.89-4.33-8.55-7.39-7.78a7 7 0 0 1 .68-1.56c.44-.76 4.85-2.44 4.85-2.44"
        ></path>
        <path
          fill="#2e353a"
          d="M272.16 410.76a7.6 7.6 0 0 0-1-2.6s-.32-3.74 3.87-10.63l-2.07-3a3 3 0 0 0-3.22-1.11 1.5 1.5 0 0 0-.47.21 21 21 0 0 0-2 1.72 73 73 0 0 0-5.7 6.62l.48.41 3.75-4c1.28-1.36 1 1.23 0 3s-1.72 4 1.33 6.7c3.56 3.21 5.19 4.35 5.03 2.68"
        ></path>
        <path
          fill="#b97964"
          d="M276.42 395s-1.77 3.26-3.51 7.08a16.6 16.6 0 0 0-1.75 6.1s-2.68-1.58-2.35-4 3.54-8.91.93-10.69a7.3 7.3 0 0 1 1.62-.52c.87-.19 5.06 2.03 5.06 2.03"
        ></path>
        <path
          fill="#263238"
          d="m277.59 255.97-.16 4.11 28.16-1.09.19-4.86z"
        ></path>
        <path
          fill="#fff"
          d="m277.59 255.97-.16 4.11 28.16-1.09.19-4.86z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#263238"
          d="m285.662 254.638 1.4-.019.094 7.11-1.4.018zM302.894 253.4l1.4-.02.094 7.11-1.4.019z"
        ></path>
        <path
          fill="#fff"
          d="M298.84 254.87a1.64 1.64 0 0 0-1.26-.44l-3.33.26a1.65 1.65 0 0 0-1.52 1.64v2.12a1.65 1.65 0 0 0 .52 1.22 1.68 1.68 0 0 0 1.12.44h.14l3.33-.27a1.65 1.65 0 0 0 1.52-1.64v-2.11a1.65 1.65 0 0 0-.52-1.22m-1.08 4.13-3.33.27a.82.82 0 0 1-.61-.21.84.84 0 0 1-.25-.6v-2.12a.8.8 0 0 1 .74-.79l3.33-.26h.07a.78.78 0 0 1 .54.21.8.8 0 0 1 .25.59v.32a.6.6 0 0 0-.13 0l-.93.06a.57.57 0 1 0 .07 1.13l.94-.07v.7a.78.78 0 0 1-.69.77"
        ></path>
        <path
          fill="#0E70EB"
          d="M269.94 220c.6 1.54.35 2.13.85 3.51s1.06 2.87 1.52 4.18c1.09 3.1 1.94 5.78 2.63 8.16 2.1 7.34 2.46 21.46 2.46 21.46l28.33-2c2-26.27-2.54-39.24-2.54-39.24s-.71-.07-1.85-.15c-2.16-.15-5.87-.37-9.26-.34a93 93 0 0 0-11.92 1.13c-2.68.38-6.97 1.08-10.22 3.29"
        ></path>
        <path
          fill="#fff"
          d="M269.94 220c.6 1.54.35 2.13.85 3.51s1.06 2.87 1.52 4.18c1.09 3.1 1.94 5.78 2.63 8.16 2.1 7.34 2.46 21.46 2.46 21.46l28.33-2c2-26.27-2.54-39.24-2.54-39.24s-.71-.07-1.85-.15c-2.16-.15-5.87-.37-9.26-.34a93 93 0 0 0-11.92 1.13c-2.68.38-6.97 1.08-10.22 3.29"
          opacity="0.6"
        ></path>
        <path
          fill="#b97964"
          d="M290.58 221.67c-6.23-2.62-7.4-5.91-7.4-5.91 5.17-2.73 3.62-10.38 3.62-10.38l7.37 3.61a23 23 0 0 0-1.21 3.19c-1.37 4.7.75 5.34.75 5.34.66 2.93-3.13 4.15-3.13 4.15"
        ></path>
        <path
          d="M294.17 209a23 23 0 0 0-1.21 3.19c-3.51-1.91-6.16-6.8-6.16-6.8Z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#0E70EB"
          d="m281.94 216.42 4.39 9.59 4.73-4.04 5.01 2.07-.58-8.44-3.02-2.36-1.41 8.12-6.68-7.75z"
        ></path>
        <path
          fill="#fff"
          d="m281.94 216.42 4.39 9.59 4.73-4.04 5.01 2.07-.58-8.44-3.02-2.36-1.41 8.12-6.68-7.75z"
          opacity="0.4"
        ></path>
        <path
          fill="#263238"
          d="M307.15 185.81s3.23.06 3.81 3.95-1.95 4.3-1.95 4.3 1.29 4.27-3 4-20.08-.61-20.08-.61-2.72-1.62-2.78-4a5 5 0 0 1 1.7-3.76s-3.06-3.18.94-6.28 21.36 2.4 21.36 2.4"
        ></path>
        <path
          fill="#263238"
          d="M296.07 178.88s2.56-2.44-.24-5.65c0 0 1.14-4.23-2.8-5.39a5.55 5.55 0 0 0-6 1.46s-3.52-3.79-6.49-1.32-1.07 6.14-1.07 6.14-4.75.19-3.25 4.1 4.32 3.47 4.32 3.47-1.84 1.46 0 3.5 7.28 0 7.28 0ZM300.46 189.76s.91 8.14.14 11.14c1.91 3.26 7.08-4.59 8.41-10.48-6.32.28-8.55-.66-8.55-.66"
        ></path>
        <path
          fill="#b97964"
          d="M287.45 191.34c-1.79 6.83-2.7 9.68-.45 14.23 3.38 6.84 12.15 7.56 15.95 1.4 3.42-5.53 5.79-15.77.12-20.59a9.64 9.64 0 0 0-15.62 4.96"
        ></path>
        <path
          fill="#263238"
          d="M285.55 187.15s.27 6.52-.52 8.86c1.34 2.7 5.89-3.25 7.28-7.86 1.03-4.15-6.76-1-6.76-1"
        ></path>
        <path
          fill="#0E70EB"
          d="M287.26 177.81c-2 1.61-2.66 4.15-1.44 5.67s3.83 1.44 5.85-.17 2.65-4.15 1.44-5.67-3.84-1.44-5.85.17"
        ></path>
        <path
          fill="#263238"
          d="M307.15 185.81c-.39-3.44-6.26-8.08-13.89-7.55-6.89.47-10.87 8.32-6.65 10.16s10.81-.62 10.81-.62Z"
        ></path>
        <path
          fill="#b97964"
          d="M283.94 196.44a5.15 5.15 0 0 0 1.4 3.68c1.26 1.3 2.8.4 3.22-1.26.37-1.5.17-4-1.45-4.66a2.31 2.31 0 0 0-3.17 2.24"
        ></path>
        <path
          fill="#263238"
          d="M297.64 196.81c-.18.55 0 1.08.32 1.2s.79-.23 1-.77 0-1.09-.32-1.2-.82.23-1 .77M303.8 198.84c-.18.55 0 1.08.32 1.2s.79-.23 1-.77 0-1.08-.32-1.2-.8.23-1 .77"
        ></path>
        <path fill="#263238" d="M304.6 198.05h1.44s-1.04.85-1.44 0"></path>
        <path
          fill="#a24e3f"
          d="M301.21 199a15.5 15.5 0 0 0 .79 4.12 2.47 2.47 0 0 1-2.06-.28Z"
        ></path>
        <path
          fill="#263238"
          d="M296.36 203.9a4.66 4.66 0 0 1-2.2-2.64.13.13 0 0 1 .1-.17.14.14 0 0 1 .17.1 4.59 4.59 0 0 0 3 2.86.14.14 0 0 1-.09.27 5.3 5.3 0 0 1-.98-.42M295.38 193a.24.24 0 0 1-.1-.1.27.27 0 0 1 .1-.38 3.27 3.27 0 0 1 3-.19.29.29 0 0 1 .12.38.29.29 0 0 1-.38.12 2.68 2.68 0 0 0-2.48.17.28.28 0 0 1-.26 0M306.9 196.93a.24.24 0 0 1-.1-.1 2.74 2.74 0 0 0-2.08-1.36.27.27 0 0 1-.27-.28.28.28 0 0 1 .29-.28 3.29 3.29 0 0 1 2.54 1.63.29.29 0 0 1-.09.39.3.3 0 0 1-.29 0M298.45 196l1.43.06s-1.01.81-1.43-.06"
        ></path>
        <path
          fill="#263238"
          d="M303.6 181s5-.74 6.34 3-5.53 7.23-7.94 5.73c0 0-5.33 4.56-8.68.36 0 0-3.28 1.82-5.5-.9s10.6-13.26 15.78-8.19M301.632 219.958l1.639 1.28-9.007 11.53-1.64-1.281z"
        ></path>
        <path
          fill="#263238"
          d="m312.28 208.93-.87-.69c-2.32-1.81-6.35-.52-9 2.88s-2.93 7.63-.61 9.44l.87.68c2.32 1.81 6.35.52 9-2.88s2.93-7.62.61-9.43m-8.14 3.55c2.06-2.63 5.1-3.87 7-3 1.33 1.61.86 4.86-1.2 7.49s-5.09 3.88-7 3c-1.33-1.6-.85-4.86 1.2-7.49m7.06 4.64c-.13.19-.26.38-.41.56s-.29.36-.44.53a11.491 11.491 0 0 0 .85-1.09m-7.48-5.85-.45.53-.4.56c.12-.19.26-.37.4-.56s.29-.36.45-.53"
        ></path>
        <path
          fill="#fff"
          d="M312.28 208.93c-2.32-1.82-6.35-.53-9 2.87s-2.93 7.63-.61 9.44 6.35.52 9-2.88 2.93-7.62.61-9.43m-8.94 11.44c-1.8-1.41-1.44-5 .8-7.89s5.66-4.09 7.46-2.68 1.43 5-.81 7.88-5.65 4.1-7.45 2.69"
          opacity="0.2"
        ></path>
        <path
          d="M280.24 232.26s2.76 9.12-3.82 11.61 3.82-11.61 3.82-11.61"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#b97864"
          d="m279.11 227.36-.5 10.32c-.07 1.69-.1 3.39 0 4.89a13 13 0 0 0 .14 1.46 4 4 0 0 0-.39-.34 1.48 1.48 0 0 0-1-.25c-.26.09.32 0 .83-.3A16 16 0 0 0 280 242a45 45 0 0 0 3.69-3.23c2.42-2.36 4.82-4.93 7.11-7.5l3.2 2.23a71 71 0 0 1-6 9.1 39 39 0 0 1-3.8 4.25 17.6 17.6 0 0 1-2.46 2 11.3 11.3 0 0 1-1.64.92 7 7 0 0 1-2.43.62 5.42 5.42 0 0 1-3.47-.95 6.24 6.24 0 0 1-2-2.41 13.4 13.4 0 0 1-1-3.69 50 50 0 0 1-.42-5.7 98 98 0 0 1 .35-10.86Z"
        ></path>
        <path
          fill="#b97964"
          d="m290.69 230.87 3.79-5.1 3.43 6.59s-3.47 1.94-6.36 1.3Z"
        ></path>
        <path
          fill="#b97964"
          d="m299.19 224.57 1.63 5.37-2.91 2.43-3.43-6.6z"
        ></path>
        <path
          fill="#0E70EB"
          d="M270.56 219.58c-2.92 2.09-2.9 18.17-2.9 18.17l11.37.88s3.07-12.29.74-16.27c-1.97-3.36-5.5-5.43-9.21-2.78"
        ></path>
        <path
          fill="#fff"
          d="M270.56 219.58c-2.92 2.09-2.9 18.17-2.9 18.17l11.37.88s3.07-12.29.74-16.27c-1.97-3.36-5.5-5.43-9.21-2.78"
          opacity="0.6"
        ></path>
        <path
          fill="#0E70EB"
          d="M315.71 241.47a12.51 12.51 0 0 1 10.89-11.38l-1.2 2 2.29-1.36-10.5 13.17Z"
        ></path>
        <path
          fill="#fff"
          d="M315.71 241.47a12.51 12.51 0 0 1 10.89-11.38l-1.2 2 2.29-1.36-10.5 13.17Z"
          opacity="0.8"
        ></path>
        <path
          fill="#0E70EB"
          d="m299.26 230.66 3.61-.11 17.28 5.86-15.75 24.06-15.5-3.87a1.66 1.66 0 0 1-1-2.42l6.26-11.32a.74.74 0 0 0 0-.72l-.85-1.51a1 1 0 0 1 0-1l4.2-7.87a2.14 2.14 0 0 1 1.75-1.1"
        ></path>
        <path
          fill="#0E70EB"
          d="m320.15 236.41 9.84-6.32-16.18 24.04-9.41 6.34z"
        ></path>
        <path
          d="m320.15 236.41 9.84-6.32-16.18 24.04-9.41 6.34z"
          opacity="0.2"
          style={{ isolation: 'isolate' }}
        ></path>
        <path
          fill="#b97964"
          d="m321.82 245.66-4.15-1.79-2.45 5 1.43 2.5a1.94 1.94 0 0 0 2.67 1.24c1-.34 2.29-2.48 2.61-3.53a13.7 13.7 0 0 0-.11-3.42"
        ></path>
      </g>
    </SvgIcon>
  );
}
