const OMDB_URL = "http://www.omdbapi.com/";

export const omdbUrl = (params) =>
  `${OMDB_URL}?${new URLSearchParams({ apikey: import.meta.env.VITE_OMDB_KEY, ...params })}`;

export const COMMENTS_URL =
  "https://striveschool-api.herokuapp.com/api/comments/";

export const authHeaders = () => ({
  Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
});

export const checkOmdb = (data) => {
  if (data.Response === "False") throw new Error(data.Error);
  return data;
};

const YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";

export const youtubeTrailerUrl = (query) =>
  `${YOUTUBE_SEARCH_URL}?${new URLSearchParams({
    part: "snippet",
    q: query,
    type: "video",
    maxResults: "1",
    key: import.meta.env.VITE_YOUTUBE_KEY,
  })}`;