import { API } from "../api";

export const getDashboardStats =
  async () => {
    try {
      const { data } =
        await API.get(
          "/dashboard/stats"
        );

      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  export const getGrowthTrend =
  async () => {

    try {

      const { data } =
        await API.get(
          "/dashboard/growth-trend"
        );

      return data;

    } catch (error) {

      console.log(error);
      throw error;

    }
};