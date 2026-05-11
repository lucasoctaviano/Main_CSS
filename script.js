const produto = {
    nome: "mouser gamer",
    preco: 89.90,
    categoria: "informática",
}

console.log (produto);
console.log (produto.nome);

//#############################

const nomes = ['Ana', 'Carlos', 'mariana'];

console.log(nomes);
console.log(nomes[1]);

//############################

const produtos = [
    {
        nome: 'teclado mecânico', 
        preco: 199.90,
        categoria: 'informatica',
    },
    {
        nome: 'Cadeira gamer', 
        preco: 899.90,
        categoria: 'Móveis',
    },
    {
        nome: 'Monitor 24', 
        preco: 749.90,
        categoria: 'informatica',
    },
];

produtos.forEach((produto) => {
    console.log(produto.nome);
});

produtos.forEach((produto) => {
    console.log(produto.nome);
});

/*
    Dom - Modelo de Objeto em um Documento
*/

const listaProdutos = document.getElementById('lista-produtos')
//const listaProdutos = document.getElementsByTagName('lista-produtos')
//const listaProdutos = document.getElementsByClassName('lista-produtos')
//const listaProdutos = document.querySelector('#lista-produtos')

produtos.forEach((produto) => {
    listaProdutos.innerHTML = 
    `<div>
        <h2>${produto.nome}</h2>
        <p>Preço: R$ ${produto.preco}</p>
        <p>categoria: ${ produto.categoria}</p>
        <hr/>
    </div>`
})