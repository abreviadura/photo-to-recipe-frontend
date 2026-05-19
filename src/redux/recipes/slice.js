import { createSlice } from "@reduxjs/toolkit";
import {
  fetchRecipes,
  fetchRecipeBySlug,
  fetchRecipesByCategory,
  fetchRecipesByAuthor,
  fetchMyRecipes,
  createRecipe,
  createRecipeFromImage,
  updateRecipe,
  deleteRecipe,
} from "./operations";

const initialState = {
  items: [],
  myRecipes: [],
  myRecipesPage: 1,
  myRecipesLimit: 20,
  myRecipesTotalItems: 0,
  myRecipesTotalPages: 0,
  currentRecipe: null,
  page: 1,
  limit: 10,
  totalItems: 0,
  totalPages: 0,
  isLoading: false,
  isSavingFromImage: false,
  myRecipesLoading: false,
  error: null,
};

const recipesSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    clearCurrentRecipe(state) {
      state.currentRecipe = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.data;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalItems = action.payload.totalItems;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchRecipeBySlug.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecipeBySlug.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentRecipe = action.payload;
      })
      .addCase(fetchRecipeBySlug.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchRecipesByCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecipesByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.data;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalItems = action.payload.totalItems;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchRecipesByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchRecipesByAuthor.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecipesByAuthor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.data;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalItems = action.payload.totalItems;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchRecipesByAuthor.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(createRecipe.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyRecipes.pending, (state) => {
        state.myRecipesLoading = true;
        state.error = null;
      })
      .addCase(fetchMyRecipes.fulfilled, (state, action) => {
        state.myRecipesLoading = false;
        state.myRecipes = action.payload.data;
        state.myRecipesPage = action.payload.page;
        state.myRecipesLimit = action.payload.limit;
        state.myRecipesTotalItems = action.payload.totalItems;
        state.myRecipesTotalPages = action.payload.totalPages;
      })
      .addCase(fetchMyRecipes.rejected, (state, action) => {
        state.myRecipesLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(createRecipeFromImage.pending, (state) => {
        state.isSavingFromImage = true;
        state.error = null;
      })
      .addCase(createRecipeFromImage.fulfilled, (state, action) => {
        state.isSavingFromImage = false;
        const recipe = action.payload.data;
        if (recipe) {
          state.myRecipes.unshift(recipe);
        }
      })
      .addCase(createRecipeFromImage.rejected, (state, action) => {
        state.isSavingFromImage = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(createRecipe.fulfilled, (state, action) => {
        state.isLoading = false;
        const recipe = action.payload.data;
        if (recipe) {
          state.items.unshift(recipe);
          state.myRecipes.unshift(recipe);
        }
      })
      .addCase(createRecipe.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(updateRecipe.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateRecipe.fulfilled, (state, action) => {
        state.isLoading = false;
        const updated = action.payload.data;
        if (!updated) return;

        state.items = state.items.map((recipe) =>
          recipe._id === updated._id ? updated : recipe
        );

        state.myRecipes = state.myRecipes.map((recipe) =>
          recipe._id === updated._id ? updated : recipe
        );

        if (state.currentRecipe?._id === updated._id) {
          state.currentRecipe = updated;
        }
      })
      .addCase(updateRecipe.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(deleteRecipe.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteRecipe.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = state.items.filter(
          (recipe) => recipe._id !== action.payload
        );

        state.myRecipes = state.myRecipes.filter(
          (recipe) => recipe._id !== action.payload
        );

        if (state.currentRecipe?._id === action.payload) {
          state.currentRecipe = null;
        }
      })
      .addCase(deleteRecipe.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { clearCurrentRecipe } = recipesSlice.actions;
export default recipesSlice.reducer;