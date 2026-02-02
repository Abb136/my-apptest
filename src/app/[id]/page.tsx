import { Summary } from "../countries summary/component/Summary"
import MyMap from "../countries summary/component/map"
import { Countries } from "../types"
interface Props {
    params:Promise<{id:string}>
    searchParams:Promise<any>
}
export default async function HomePage({params}:Props) {
    const {id} = await params
    const response = await fetch(`https://restcountries.com/v3.1/name/${id}`)
    const countries = await response.json() as Countries
    console.log(countries)
    return <>
        {countries.map((value,index)=> {
            return <>
                <Summary key={index} index={index} country={value}></Summary>
                <MyMap countries={[{name: value.name.common,latlng: value.latlng}]}>
                </MyMap>
            </>
        })}
    </>
}
