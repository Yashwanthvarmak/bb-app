import {useState} from 'react'

function SearchInput() {
const [searchText, setSearchText] = useState("")

    return(
        <div>
            <input type="text" placeholder="Type something..." 
            onChange={(e) => setSearchText(e.target.value)} />
            <p>You typed:{searchText} </p>
        </div>
    )
}

export default SearchInput