import { Country } from "/Users/LENOVO/InterProjrcts/my-app/src/app/types";

export function Summary({country,index}:{country: Country,index: number}){
    return(
      <div key={index} className='grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid:6 mt-3'>
        <a href={`/${country.name.common}`}>
          <img src={country.flags.png} alt='Flag' className='rounded-lg object-cover w h-auto'/>
          <p className="text-2xl text">{country.name.common}</p>
          <span className='block text-gray-400'>
            Population
            <span className="text-rose-400"> {country.population}</span>
          </span>
          <span className='block text-gray-400'>
            Capital
            <span className="text-purple-400"> {country.capital?.[0] || 'No Capital'}</span>
          </span>
        </a>
      </div>
    );
}