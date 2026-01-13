import axios from "axios";

export async function homeMealsApi(){
   
   try {
    const{data}= await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?f=a')
   console.log(data);
   return data
    
   } catch (error) {
    console.log(error.response.data);

    return error.response.data
    
    
   }
   
}