import axios from "axios";
export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "079a75fb8d634bf1963de87f7d32a6c2",
  },
});
