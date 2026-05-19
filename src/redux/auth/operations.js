import { createAsyncThunk } from "@reduxjs/toolkit";

import { api } from "../../api/client.js";

const ENDPOINTS = {
  register: "/auth/register",
  login: "/auth/login",
  logout: "/auth/logout",
  refresh: "/auth/refresh",
};

export const token = {
  set(value) {
    api.defaults.headers.common.Authorization = `Bearer ${value}`;
  },
  unset() {
    delete api.defaults.headers.common.Authorization;
  },
};

const errMsg = (e) =>
  e?.response?.data?.message || e?.response?.data?.error || e.message || "Error";

export const register = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      await api.post(ENDPOINTS.register, {
        name,
        email,
        password,
      });

      const loginResponse = await api.post(ENDPOINTS.login, {
        email,
        password,
      });

      const accessToken = loginResponse?.data?.data?.accessToken || null;
      const user = loginResponse?.data?.data?.user || null;

      if (!accessToken) {
        throw new Error("No access token");
      }

      token.set(accessToken);

      return {
        user,
        token: accessToken,
      };
    } catch (e) {
      token.unset();
      return rejectWithValue(errMsg(e));
    }
  }
);

export const logIn = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await api.post(ENDPOINTS.login, {
        email,
        password,
      });

      const accessToken = data?.data?.accessToken || null;
      const user = data?.data?.user || null;

      if (!accessToken) {
        throw new Error("No access token");
      }

      token.set(accessToken);

      return {
        user,
        token: accessToken,
      };
    } catch (e) {
      token.unset();
      return rejectWithValue(errMsg(e));
    }
  }
);

export const logOut = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await api.post(ENDPOINTS.logout);
      token.unset();
      return true;
    } catch (e) {
      token.unset();
      return rejectWithValue(errMsg(e));
    }
  }
);

export const refresh = createAsyncThunk(
  "auth/refresh",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.post(ENDPOINTS.refresh);

      const accessToken = data?.data?.accessToken || null;
      const user = data?.data?.user || null;

      if (!accessToken) {
        throw new Error("No access token");
      }

      token.set(accessToken);

      return {
        user,
        token: accessToken,
      };
    } catch (e) {
      token.unset();
      return rejectWithValue(errMsg(e));
    }
  }
);