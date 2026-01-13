// www.themealdb.com/api/json/v1/1/filter.php?c=Seafood

import axios from "axios";

export async function filterCategoryApi(id) {
  try {
    const { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${id}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching meal details:", error.message);
    return null;
  }
}
