import { useState } from "react";


function Footer (){
    const[mensagem, setMensagem] = useState("promoção ATIVA com sucesso!!! aprovdeite o deconto")

    const trocarMensagem = () => {
    setMensagem(mensagem=== "promoção ATIVA com sucesso!!! aprovdeite o deconto" ? "preço atualizado para valor normal" : "promoção ATIVA com sucesso!!! aprovdeite o deconto")
    }
    return(
        <footer>
            <p> {mensagem}</p>
            <button onClick={trocarMensagem}>Trocar Mensagem</button>
        </footer>
    )

}
export default Footer