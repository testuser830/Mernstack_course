import { createContext, useContext } from 'react';

export const UnreadContext = createContext({
  totalUnread: 0,
  unreadByMatch: {},
  markMatchRead: async () => {},
});

export const useUnread = () => useContext(UnreadContext);
