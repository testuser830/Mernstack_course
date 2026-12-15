import api from './axios';

export const fetchDiscoveryFeed = async () => {
  const { data } = await api.get('/users/feed');
  return data.profiles || [];
};

export const sendSwipeAction = async (targetUserId, direction) => {
  const endpoint =
    direction === 'right'
      ? `/swipes/like/${targetUserId}`
      : `/swipes/dislike/${targetUserId}`;
  const { data } = await api.post(endpoint);
  return data;
};

export const undoSwipeAction = async (targetUserId) => {
  const { data } = await api.post('/swipes/undo', { targetUserId });
  return data;
};

export const fetchMatches = async () => {
  const { data } = await api.get('/matches');
  return data.matches || [];
};

export const removeMatchApi = async (matchId) => {
  const { data } = await api.delete(`/matches/${matchId}`);
  return data;
};

export const fetchActivityStats = async () => {
  const { data } = await api.get('/users/stats');
  return data;
};
