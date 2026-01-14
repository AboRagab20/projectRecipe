import React, { useEffect, useState } from "react";
import { listMealsApi } from "../services/ListMealsApi";
import { homeMealsApi } from "../services/HomeMealsApi";
import { filterCategoryApi } from "../services/FilterCategoryApi";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [allCategories, setAllCategories] = useState([]);
  const [allMeals, setAllMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get categories
  async function getCategories() {
    const response = await listMealsApi();
    setAllCategories(response.meals);
  }

  // Get all meals
  async function getMeals() {
    const response = await homeMealsApi();
    setAllMeals(response.meals);
    setFilteredMeals(response.meals);
  }

  // Filter meals by category
  async function handleCategoryClick(category) {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredMeals(allMeals);
    } else {
      const response = await filterCategoryApi(category);
      setFilteredMeals(response.meals);
    }
  }

  useEffect(() => {
    getCategories();
    getMeals();
  }, []);

  return (
    <div className="p-4 overflow-hidden sm:ml-64 min-h-screen">
      <div className="container py-8 px-4">
        <h1 className="text-4xl font-bold bg-amber-600 bg-clip-text text-transparent">
          Learn, Cook, Eat Your Food
        </h1>

        <div className="sm:hidden mt-8">
  <select
    value={selectedCategory}
    onChange={(e) => handleCategoryClick(e.target.value)}
    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
  >
    <option value="All">All</option>

    {allCategories.map((meal) => (
      <option key={meal.idCategory} value={meal.strCategory}>
        {meal.strCategory}
      </option>
    ))}
  </select>
</div>



        {/* Navbar */}
        <ul className="sm:flex py-3 hidden mt-8 flex-wrap gap-4 font-medium text-center text-gray-500 border-b border-gray-200">
          <li>
            <button
              onClick={() => handleCategoryClick("All")}
              className={`inline-block px-4 py-2 rounded-full border ${
                selectedCategory === "All"
                  ? "bg-gray-200 text-gray-800"
                  : "hover:bg-gray-50"
              }`}
            >
              All
            </button>
          </li>

          {allCategories.map((meal) => (
            <li key={meal.idMeal}>
              <button
                onClick={() => handleCategoryClick(meal.strCategory)}
                className={`inline-block px-4 py-2 rounded-full border ${
                  selectedCategory === meal.strCategory
                    ? "bg-gray-200 text-gray-800"
                    : "hover:bg-gray-50"
                }`}
              >
                {meal.strCategory}
              </button>
            </li>
          ))}
        </ul>

        <div className="meals mt-12 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20">
          {filteredMeals.map((meal) => (
            <div
              key={meal.idMeal}
              className="meal text-center hover:shadow-xl group hover:scale-105 duration-300 transition-all bg-white p-12 pb-4 rounded-[35px]"
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full duration-700 transition-all rounded-full drop-shadow-xl -translate-y-20 shadow-2xl"
              />
              <h3 className="font-semibold -mt-12 font-Pacifico tracking-wider text-xl">
                {meal.strMeal.split(" ").slice(0, 2).join(" ")}
              </h3>
              <h5 className="flex justify-center items-center gap-2 text-emerald-600">
                {meal.strArea}
              </h5>
              <Link
                to={`/recipepage/${meal.idMeal}`}
                className="text-white bg-emerald-500 mt-4 hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 px-8 py-2 rounded-full inline-block"
              >
                View Recipe
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
