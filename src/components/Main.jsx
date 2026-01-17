import { useState } from "react"




function Main(){

 
const[imagem, setImagem]= useState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKfNg5RYVJn6VHTrAyoONLC0HnDZjt3MoQXw&s");

const [nome, setNome]= useState("X.Tudo");

const [preço, setPreço]= useState("23.99");


//sintaxe aaroow function: const nomeDaFunção = () => {}

const trocarImagem = () => {setImagem("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ01VzP7K0yx5UpFgsrlNglx9hU6U9v_UykSQ&s");
 };
const trocarNome = () => {setNome("Sorvete");
};

    return(
        <main>
            <section>

                {/* <article>
                    <img src="" alt="" />
                    <h2>Batata frita</h2>
                    <p>R$10</p>
                </article>

                <article> */}

             <article>
                <img src={imagem} alt={nome}/>
                <h2>{nome}</h2>
                <h3>R$ {preço}</h3>
                <button onClick={trocarImagem}>trocar imagem</button>
                <button onClick={trocarNome}>trocar nome</button>
                <button onClick={()=>{setPreço(14.95)}}>trocar preço</button>
             </article>

            </section>
        </main>
    )
}
export default Main