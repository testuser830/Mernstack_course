import api from './axios';

export const fetchDiscoveryFeed = async () => {
  const { data } = await api.get('/users/feed');
  return data.profiles || [];
};

export const sendSwipeAction = async (targetUserId, direction) => {
  const { data } = await api.post('/swipes', { targetUserId, direction });
  return data;
};

export const undoSwipeAction = async (targetUserId) => {
  const { data } = await api.post('/swipes/undo', { targetUserId });
  return data;
};
