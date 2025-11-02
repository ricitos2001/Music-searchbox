import React from 'react'
import getToken from "./utils/getToken.js";

const App = () => {

    const token = getToken()
    return (
        <div>
            <h1>Music Searchbox</h1>
        </div>
    )
}
export default App
