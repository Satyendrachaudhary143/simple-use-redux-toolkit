import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (_, thunkAPI) => {
  try {
    const res = await api.get('/posts');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const fetchAllPosts = createAsyncThunk('posts/fetchAllPosts', async (_, thunkAPI) => {
  try {
    const res = await api.get('/posts?all=true');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const fetchPost = createAsyncThunk('posts/fetchPost', async (id, thunkAPI) => {
  try {
    const res = await api.get(`/posts/${id}`);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const createPost = createAsyncThunk('posts/createPost', async (data, thunkAPI) => {
  try {
    const res = await api.post('/posts', data);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const updatePost = createAsyncThunk('posts/updatePost', async ({ id, data }, thunkAPI) => {
  try {
    const res = await api.put(`/posts/${id}`, data);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const deletePost = createAsyncThunk('posts/deletePost', async (id, thunkAPI) => {
  try {
    await api.delete(`/posts/${id}`);
    return id;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [], selected: null, status: 'idle', error: null },
  reducers: {
    clearSelected(state) { state.selected = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.fulfilled, (s, a) => { s.items = a.payload; s.status = 'succeeded'; })
      .addCase(fetchAllPosts.fulfilled, (s, a) => { s.items = a.payload; s.status = 'succeeded'; })
      .addCase(fetchPost.pending, (s) => { s.status = 'loading'; s.selected = null; })
      .addCase(fetchPost.fulfilled, (s, a) => { s.selected = a.payload; s.status = 'succeeded'; })
      .addCase(fetchPost.rejected, (s, a) => { s.error = a.payload?.message; s.status = 'failed'; })

      .addCase(createPost.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(updatePost.fulfilled, (s, a) => {
        s.items = s.items.map(p => (p._id === a.payload._id ? a.payload : p));
        if (s.selected && s.selected._id === a.payload._id) s.selected = a.payload;
      })
      .addCase(deletePost.fulfilled, (s, a) => {
        s.items = s.items.filter(p => p._id !== a.payload);
        if (s.selected && s.selected._id === a.payload) s.selected = null;
      });
  }
});

export const { clearSelected } = postsSlice.actions;
export default postsSlice.reducer;
