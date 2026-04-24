import { useState, useEffect } from 'react';
import styles from './Cardapio.module.css'

// imports que o professor vai passar

function Cardapio() {
    const [pratos, setPratos] = useState([])
    const [carregando, setCarregando] = useState(true)


    useEffect(() => {
        fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert')
        .then(response => response.json())
        .then(dados => {
            setPratos(dados.meals)
            setCarregando(false)
        })
        .catch(erro => {
            console.erro("Deu ruim na busca:", erro)
            setCarregando(false)
        })
    }, [])

    if (carregando) {
        return <h2 className={styles.loading}> Buscando pratos... </h2>
    }



    return (
        <div className={styles.container}>
            <h1>Cardápio de Sobremesas</h1>
        
            <div className={styles.grid}>
        {pratos.map(item => (
            <div key={item.idMeal} className={styles.card}>
            <img src={item.strMealThumb} alt={item.strMeal} />
            <h3>{item.strMeal}</h3>
            </div>
        ))}
        </div>
    </div>
    )
}

export default Cardapio