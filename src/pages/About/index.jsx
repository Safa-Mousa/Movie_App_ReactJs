import React, { useContext } from 'react'
import { ThemeContext } from '../../context/theme'

export default function About() {
    const {theme,setTheme} =useContext(ThemeContext)
    return (
        <>
    <h1>{theme}</h1>
    <button className={(theme=='light')?'bg-dark text-light':'bg-light text-dark'} 
        onClick={()=>{
            setTheme((theme=='light')?'dark' :'light')
        }}
    >{(theme=='light')?'dark' :'light'}
    </button>
        </>
    )
}
