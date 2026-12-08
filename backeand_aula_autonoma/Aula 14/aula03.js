const materiais = ["Mouse", "Teclado", "Carro"];
console.log (`posicao 1: ${materiais[1]}`);
console.log (`Tamanho: ${materiais.length}`);

for (let i = 0; i<materiais.length;i++){
    console.log(i+1, materiais[i]);
}
// para o array começar no 0 só tirar o +1