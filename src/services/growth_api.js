import Auth_API from "./apiConfig";

export const getMyPrograms = async () => {
  try {
    const response = await Auth_API.get("/user/get-my-programs");
    return response.data;
    
  } catch (error) {
    console.error("Error:", error.message);
    throw new Error("An unexpected error occurred. Please try again.");
  }
};

export const createNote = async (data) => {
  try {
    const response = await Auth_API.post("/growth/notes", data);
    return response.data;
  } catch (error) {
    console.error("Error:", error.message);
    throw new Error("An unexpected error occurred. Please try again.");
  }
};

export const updateNote = async (noteId, data) => {
  try {
    const response = await Auth_API.put(`/growth/notes/${noteId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error:", error.message);
    throw new Error("An unexpected error occurred. Please try again.");
  }
}

export const deleteNote = async (noteId) => {
  try {
    const response = await Auth_API.delete(`/growth/notes/${noteId}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.message);
    throw new Error("An unexpected error occurred. Please try again.");
  }
}

export const getMyNotes = async (params) => {
  try {
    const response = await Auth_API.get('/growth/notes',{params});
    return response.data;
  } catch (error) {
    console.error("Error:", error.message);

    throw new Error("An unexpected error occurred. Please try again.");
  }
};

export const getMyResources = async () => {
  try{
    const response = await Auth_API.get("/user/get-my-resources")
    return response.data.response.resources
  }catch(error) {
    throw new Error("An unexpected error occurred. Please try again.")
  }

}