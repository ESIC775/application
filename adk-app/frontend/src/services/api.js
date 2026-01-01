const API_URL = "http://localhost:4000/api";

export const checkHealth = async () => {
  const response = await fetch(`${API_URL}/health`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const createProspect = async (prospectData) => {
  const response = await fetch(`${API_URL}/prospects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(prospectData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to submit");
  }
  return response.json();
};

export const getProspects = async (token) => {
  const response = await fetch(`${API_URL}/prospects`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch prospects");
  }
  return response.json();
};

export const updateProspectStatus = async (id, status, token) => {
  const response = await fetch(`${API_URL}/prospects/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to update status");
  }
  return response.json();
};

// --- Projects ---

export const getProjects = async (token) => {
  const response = await fetch(`${API_URL}/projects`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch projects");
  }
  return response.json();
};

export const getProjectById = async (id, token) => {
  const response = await fetch(`${API_URL}/projects/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch project");
  }
  return response.json();
};

export const createProject = async (projectData, token) => {
  const response = await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(projectData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create project");
  }
  return response.json();
};

export const updateProject = async (id, projectData, token) => {
  const response = await fetch(`${API_URL}/projects/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(projectData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to update project");
  }
  return response.json();
};

// --- Users (Admin) ---

export const getUsers = async (token) => {
  const response = await fetch(`${API_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch users");
  }
  return response.json();
};

export const createUser = async (userData, token) => {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create user");
  }
  return response.json();
};

// --- Blog ---

export const getBlogPosts = async () => {
  const response = await fetch(`${API_URL}/blog`);
  if (!response.ok) {
    throw new Error("Failed to fetch blog posts");
  }
  return response.json();
};

export const createBlogPost = async (postData, token) => {
  const response = await fetch(`${API_URL}/blog`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(postData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create blog post");
  }
  return response.json();
};

export const deleteBlogPost = async (id, token) => {
    const response = await fetch(`${API_URL}/blog/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to delete blog post");
    }
    return response.json();
  };

// --- Portfolio ---

export const getPortfolioItems = async () => {
  const response = await fetch(`${API_URL}/portfolio`);
  if (!response.ok) {
    throw new Error("Failed to fetch portfolio items");
  }
  return response.json();
};

export const createPortfolioItem = async (itemData, token) => {
  const response = await fetch(`${API_URL}/portfolio`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(itemData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create portfolio item");
  }
  return response.json();
};

export const deletePortfolioItem = async (id, token) => {
    const response = await fetch(`${API_URL}/portfolio/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to delete portfolio item");
    }
    return response.json();
  };
