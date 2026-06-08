export const envConfig = {
  api_url: `${import.meta.env.VITE_REST_API_PROTOCAL}${
    import.meta.env.VITE_REST_API_HOST_PORT
  }${import.meta.env.VITE_REST_API_BASE_URL}`,
};
