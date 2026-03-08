// Matriz para desenhar o mapa
const map = [
    [2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1],
]

// Tamanho da conversão para pixel
const tileSize = 40

// Mapeamento das cores dos elementos da matriz
const tileSprites = {
    0: Assets.floor,
    1: Assets.grass,
    2: Assets.wall,
    3: Assets.enemy

}


// Função que desenha o mapa
function drawMap(){

    // Loop das linhas
    for(let y = 0; y < map.length; y++){

        // Loop das colunas
        for(let x = 0; x < map[y].length; x++){

            // Elemento atual
            let tile = map[y][x]

            // Desenha o mapa e faz a camera acompanhar
            ctx.drawImage(
                tileSprites[tile],
                x * tileSize - camera.X,
                y * tileSize - camera.Y,
                tileSize,
                tileSize
            )
        }
    }
}