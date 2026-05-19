import { createAsyncThunk } from "@reduxjs/toolkit";

import { api } from "../../api/client.js";

export const fetchRecipes = createAsyncThunk(
  "recipes/fetchAll",
  async (params = {}, thunkAPI) => {
    try {
      const { page = 1, limit = 10, query = "", category = "" } = params;

      const searchParams = new URLSearchParams();

      if (page) searchParams.append("page", page);
      if (limit) searchParams.append("limit", limit);
      if (query) searchParams.append("query", query);
      if (category) searchParams.append("category", category);

      const { data } = await api.get(`/recipes?${searchParams.toString()}`);
      return data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch recipes"
      );
    }
  }
);

export const fetchRecipeBySlug = createAsyncThunk(
  "recipes/fetchBySlug",
  async (slug, thunkAPI) => {
    try {
      const { data } = await api.get(`/recipes/${slug}`);
      return data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch recipe"
      );
    }
  }
);

export const fetchRecipesByCategory = createAsyncThunk(
  "recipes/fetchByCategory",
  async ({ category, page = 1, limit = 10 }, thunkAPI) => {
    try {
      const searchParams = new URLSearchParams();
      searchParams.append("page", page);
      searchParams.append("limit", limit);

      const { data } = await api.get(
        `/recipes/category/${category}?${searchParams.toString()}`
      );

      return data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch recipes by category"
      );
    }
  }
);

export const fetchRecipesByAuthor = createAsyncThunk(
  "recipes/fetchByAuthor",
  async ({ authorId, page = 1, limit = 10 }, thunkAPI) => {
    try {
      const searchParams = new URLSearchParams();
      searchParams.append("page", page);
      searchParams.append("limit", limit);

      const { data } = await api.get(
        `/recipes/author/${authorId}?${searchParams.toString()}`
      );

      return data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch recipes by author"
      );
    }
  }
);

export const fetchMyRecipes = createAsyncThunk(
  "recipes/fetchMine",
  async (params = {}, thunkAPI) => {
    try {
      const { page = 1, limit = 20 } = params;
      const searchParams = new URLSearchParams();
      searchParams.append("page", page);
      searchParams.append("limit", limit);

      const { data } = await api.get(`/recipes/me?${searchParams.toString()}`);
      return data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch your recipes"
      );
    }
  }
);

export const createRecipe = createAsyncThunk(
  "recipes/create",
  async (payload, thunkAPI) => {
    try {
      const { data } = await api.post("/recipes", payload);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to create recipe"
      );
    }
  }
);

export const createRecipeFromImage = createAsyncThunk(
  "recipes/createFromImage",
  async (file, thunkAPI) => {
    try {
      const formData = new FormData();
      formData.append("image", file);

      const { data } = await api.post("/recipes/from-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.data ||
          "Failed to generate recipe"
      );
    }
  }
);

export const updateRecipe = createAsyncThunk(
  "recipes/update",
  async ({ id, payload }, thunkAPI) => {
    try {
      const { data } = await api.patch(`/recipes/${id}`, payload);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to update recipe"
      );
    }
  }
);

export const deleteRecipe = createAsyncThunk(
  "recipes/delete",
  async (id, thunkAPI) => {
    try {
      await api.delete(`/recipes/${id}`);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to delete recipe"
      );
    }
  }
);
