// import { useState, useCallback } from "react";

// export const useSortedMessages = () => {
//   const [messages, setMessages] = useState([]);

//   const addMessages = useCallback((newMessages) => {
//     setMessages((prev) => {
//       const combined = [...prev, ...newMessages];
//       combined.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
//       return combined;
//     });
//   }, []);

//   const resetMessages = useCallback(() => {
//     setMessages([]);
//   }, []);

//   return { messages, addMessages, resetMessages };
// };

// export default useSortedMessages;

import { useState, useCallback } from "react";

export const useSortedMessages = () => {
  const [messages, setMessages] = useState([]);

  const addMessages = useCallback((newMessages) => {
    setMessages((prev) => {
      const map = new Map();
      [...prev, ...newMessages].forEach((msg) => {
        map.set(msg._id || msg.id, msg); // Use unique message ID
      });

      return Array.from(map.values()).sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    });
  }, []);

  const resetMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, addMessages, resetMessages };
};

export default useSortedMessages;