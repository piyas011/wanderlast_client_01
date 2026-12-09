import { authClient } from "./auth-client";

export const getTokenFromServer = () => {};

export const getTokenFromClient = async () => {
  const { data: tokenData, error: tokenError } = await authClient.token();
  if (tokenError || !tokenData?.token) {
    throw new Error(
      tokenError?.message ||
        "Could not get an authentication token. Please sign in again.",
    );
  }
  return tokenData.token;
};
