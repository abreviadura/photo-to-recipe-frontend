export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectEmail = (state) => state.auth.user?.email || null;
export const selectDisplayName = (state) => state.auth.user?.name || null;
export const selectToken = (state) => state.auth.token;
export const selectIsLoggedIn = (state) => state.auth.isLoggedIn;
export const selectIsRefreshing = (state) => state.auth.isRefreshing;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;