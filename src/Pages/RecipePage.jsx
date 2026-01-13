import React, { useEffect, useState } from "react";
import { mealDetailsApi } from "../services/MealDetailsApi";
import { useParams } from "react-router-dom";

export default function RecipePage() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  async function getMealDetails() {
    try {
      const response = await mealDetailsApi(id);
      if (response.meals && response.meals.length > 0) {
        setMeal(response.meals[0]);
      }
    } catch (error) {
      console.error("Error fetching meal details:", error);
    }
  }

  useEffect(() => {
    getMealDetails();
  }, [id]);

  if (!meal) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-4 overflow-hidden sm:ml-64 min-h-screen">
      <div className="container p-4">
        <div className="flex gap-4 flex-col lg:flex-row">
          
          <div className="lg:w-2/3">
            <h1 className="text-5xl font-semibold mb-4 font-Pacifico">
              {meal.strMeal}
            </h1>
            <div className="grid gap-4 items-stretch lg:grid-cols-2">
              <div>
                <img
                  className="w-full rounded-2xl mb-8"
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                />
                <ul className="flex gap-4 justify-center">
                  {meal.strYoutube && (
                    <li className="bg-red-600 text-white py-2 px-4 rounded-lg">
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={meal.strYoutube}
                        className="flex gap-2 justify-center items-center"
                      >
                        YouTube
                      </a>
                    </li>
                  )}
                  {meal.strSource && (
                    <li className="bg-secondary text-white py-2 px-4 rounded-lg">
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={meal.strSource}
                        className="flex gap-2 justify-center items-center"
                      >
                        Source
                      </a>
                    </li>
                  )}
                </ul>
              </div>
              <p className="font-Pacifico">{meal.strInstructions}</p>
            </div>
          </div>

          
          <div className="lg:w-1/3 p-4">
            <div className="bg-white rounded-2xl p-4">
              <h3 className="text-2xl font-semibold mb-4 border-b-4 p-2">
                Ingredients
              </h3>
              {Array.from({ length: 20 }, (_, i) => {
                const ingredient = meal[`strIngredient${i + 1}`];
                const measure = meal[`strMeasure${i + 1}`];
                if (!ingredient) return null;
                return (
                  <div
                    key={i}
                    className="flex justify-between p-2 border-b-2 last-of-type:border-b-0"
                  >
                    <span>{ingredient}</span>
                    <span>{measure}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
