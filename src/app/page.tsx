"use client"
import { Summary } from "./countries summary/component/Summary";
import { Countries } from "./types";
import { Form } from "./countries summary/Form/page";

interface Props {
    params:Promise<any>
    searchParams:Promise<{q:string}>
}
export default async function HomePage({searchParams}:Props) {
   let {q} = await searchParams ;

   const respons = await fetch("https://restcountries.com/v3.1/all?fields=name,flags");
   const countries = await respons.json() as Countries; 
  let result = countries
   if (q != undefined  ){
     result = countries.filter((country) => country.name.common.toLowerCase() === q.toLowerCase());
   } 
  return <>
  <main>
    {}
    <Form ></Form>
  {result.map((country,index)=>{
    return <Summary key={index} index={index} country={country}></Summary>
  })}
  </main>
  </>
};