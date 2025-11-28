import { Header } from "../../components/layout/header" 
import { ModalCreate } from "../../components/Modals/modalCreate"
import { useState } from "react"


export const Admin = () => {

    const [open, setOpen] = useState(false)

    const abriModal =() => {
        setOpen(true)
    }

    const fecharModal  = () => {
        setOpen(false)
    }

     return(
        <>
        
            <Header/>
            <div className="container-admin">
                
                <button className="btn-admin">Cadastrar nova musica</button>
                <ModalCreate/>
            </div>
        </>
     )
}