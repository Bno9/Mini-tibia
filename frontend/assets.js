const Assets = {
    player: new Image(),
    floor: new Image(),
    wall: new Image(),
    grass: new Image(),
    monster_sus: new Image()
}

// Caminhos das imagens
Assets.player.src = "sprites/player.png"
Assets.floor.src = "sprites/chao_madeira.png"
Assets.wall.src = "sprites/parede_tijolo.jpeg"
Assets.grass.src = "sprites/grama.jpeg"
Assets.monster_sus.src = "sprites/sus.png"

// Contador para saber quando todas imagens carregaram
let loadedAssets = 0
const totalAssets = Object.keys(Assets).length

function checkAssetsLoaded() {
    loadedAssets++
    if (loadedAssets === totalAssets) {
        initGame() // Só chama o gameLoop depois que todas as imagens estiverem prontas
    }
}

// Cada imagem dispara o onload quando termina de carregar
for (let key in Assets) {
    Assets[key].onload = checkAssetsLoaded
}