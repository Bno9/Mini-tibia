const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")

// largura da tela visível do jogo
canvas.width = 1400

// altura da tela visível do jogo
canvas.height = 900

// posição da câmera no mundo
// define qual parte do mapa está sendo exibida
let camera = {
    X: 0,
    Y: 0
}

// Chama a função de andar a cada clique no teclado
document.addEventListener("keydown", function(event) {

    andar(event.key)

})

// Limita o mapa para que o player nao saia dele
function limitarMapa(){

    player.X = Math.max(0, Math.min(player.X, canvas.width - player.Size))
    player.Y = Math.max(0, Math.min(player.Y, canvas.height - player.Size))

}

function gameLoop() {

    // Limpa o frame anterior
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    draw()
    limitarMapa()
}

function draw(){
    drawMap()
    drawPlayer()
    drawMonster()
}

function drawPlayer(){

    // Atualiza a posição da câmera para seguir o player
    // Metade da tela antes do player / player fica centralizado
    const halfWidth = canvas.width / 2
    const halfHeight = canvas.height / 2
    camera.X = player.X - halfWidth
    camera.Y = player.Y - halfHeight

    // Desenha o player na tela
    ctx.drawImage(
    Assets.player,
    player.X - camera.X,
    player.Y - camera.Y,
    player.Size,
    player.Size
    )

    // Desenha a barra de vida do player
    ctx.fillStyle = "Black"
    ctx.fillRect(
        player.X - camera.X - 5,
        player.Y - camera.Y + 45,
        50,
        10
    )

    // Desenha a vida atual do player por cima da barra de vida
    let vida_atual = (player.Status.HP / player.Status.HP_max) * 50
    ctx.fillStyle = "Red"
    ctx.fillRect(
        player.X - camera.X - 5,
        player.Y - camera.Y + 45,
        vida_atual,
        10
    )
}

function drawMonster(){

    // Desenha o inimigo na tela
    ctx.drawImage(
    Assets.monster_sus,
    monster_sus.X - camera.X,
    monster_sus.Y - camera.Y,
    monster_sus.Size,
    monster_sus.Size
    )

    // Desenha a barra de vida do inimigo
    ctx.fillStyle = "Black"
    ctx.fillRect(
        monster_sus.X - camera.X - 5,
        monster_sus.Y - camera.Y + 45,
        50,
        10
    )

    // Desenha a vida atual do inimigo por cima da barra de vida
    let vida_atual = (monster_sus.Status.HP / monster_sus.Status.HP_max) * 50
    ctx.fillStyle = "Red"
    ctx.fillRect(
        monster_sus.X - camera.X - 5,
        monster_sus.Y - camera.Y + 45,
        vida_atual,
        10
    )
}

function removeMonster(monster){
    if(monster.Status.Alive == false){
        ctx.clearRect(monster.X - camera.X, monster.Y- camera.Y, monster.Size, monster.Size)
        return
    }   // isso nao da certo porque ele apaga o mapa tambem, o jeito vai ser pegar a posição do monstro e substituir pelo pedaço do mapa que ele ta
}

// Roda o código 60 vezes por segundo
function initGame(){
    setInterval(gameLoop, 1000/60)
}