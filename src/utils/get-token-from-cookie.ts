export async function getTokenFromCookie(cookieHeader: string[] | undefined) {
  const accessToken = cookieHeader?.[0].split("=")[1];
  const refreshToken = cookieHeader?.[1].split("=")[1];

  return {
    accessToken,
    refreshToken,
  };
}
