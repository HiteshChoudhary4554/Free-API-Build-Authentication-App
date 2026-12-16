const USER_KEY = "user";

const storage = {
  async setData(data) {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(data));
      return true;
    } catch {
      return null;
    }
  },
  async getData() {
    try {
      const data = localStorage.getItem(USER_KEY);
      return data === null ? null : JSON.parse(data);
    } catch {
      return null;
    }
  },
  clearData() {
    localStorage.removeItem(USER_KEY);
  },
};

export default storage;
