import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Input ({ label, id, type, value, onChange, error }) {



    return (
        
        <div style = {{ marginBottom: "10px" }}>

            <label htmlFor={id} style={{ display: 'block', fontWeight: 'bold' }}>
                {label}
            </label>

            <input
                id = {id}
                type = {type || "text"} // Si no le pasan tipo, será texto por defecto
                value = {value}
                onChange = {onChange}
            />
            { error && <p style = {{ color: "red" }}>{error}</p> }

        </div>
    );
};

function App() {

    const [name, setName] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState( { username: "", password: ""} );

    const handleSubmit = (event) => {
        event.preventDefault();

        let usernameError = "";
        let passwordError = "";
        let isValid = true;

        if(name.length < 5) {
            usernameError = "El nombre de usuario debe tener al menos 5 caracteres.";
            isValid = false;
        }
        
        if(password.length < 8) {
            passwordError = "La contraseña debe tener al menos 8 caracteres.";
            isValid = false;
        }

        // Actualizar el estado de errores -si los hay- para mostrarlos en la interfaz
        setError({
            username: usernameError,
            password: passwordError
        });

        if(isValid) {
            console.log("Datos enviados: ", { name, password });
        }
        else {
            if(usernameError) console.log("Error de username: ", usernameError);
            if(passwordError) console.log("Error de password: ", passwordError);
        }

    }

    const handleChangue = (event) => {

        const {id, value} = event.target;

        if(id === "username") {
            setName(value);
        } else if (id === "password") {   
            setPassword(value);
        }        
    }

return(
    
    <form onSubmit = {handleSubmit}>

        <Input
            label = "Username"
            id = "username"
            value = {name}
            onChange = {handleChangue}
            error = {error.username}
        />

        <Input
            label = "Password"
            id = "password"
            value = {password}
            onChange = {handleChangue}
            error = {error.password}
        />

        
        <button type = "submit">Submit</button>

    </form>

    )

}

export default App
