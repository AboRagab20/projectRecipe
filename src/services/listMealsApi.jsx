// https://www.themealdb.com/api/json/v1/1/list.php?c=list

import axios from "axios";

export async function listMealsApi(){
   
   try {
    const{data}= await axios.get('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
   console.log(data);
   return data
    
   } catch (error) {
    console.log(error.response.data);

    return error.response.data
    
    
   }
   
}