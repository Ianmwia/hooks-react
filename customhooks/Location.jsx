import useFetch from './Usefetch'

export default function Location (){
    const [data] = useFetch('https://rickandmortyapi.com/api/location')
    const locations = data?.results || []

    return(
        <div>
            <h2 className='text-4xl'>Rick and Morty Locations</h2>
            <ul>
                {locations.map((location)=>(
                <li key={location.id}>
                <p>{location.name}</p>
                <p>{location.type}</p>
                <p>{location.dimension}</p>
                </li>
            ))}
            </ul>
        
        </div>
    )
}