// Posição do player no mapa
let player = {
    X: 400,
    Y: 300,
    Size: tileSize,

    Status: {
        HP_max: 50,
        HP: 30,
        Attack: 5,
        XP: 0,
        Gold: 0
    }
}

// Função para movimentar o player
function andar(botao){

    botao = botao.toUpperCase()

    // Salva a proxima posição para validar
    let nextX = player.X
    let nextY = player.Y

    if(botao == "W") nextY -= 10
    if(botao == "S") nextY += 10
    if(botao == "D") nextX += 10
    if(botao == "A") nextX -= 10

    // Confere se a proxima posição é válida e anda, se não cancela
    if(podeMover(nextX, nextY)){
        player.X = nextX
        player.Y = nextY
        collide(monster_sus)
    }
}

// Função que valida se nao chegou ao fim do mapa ou em algum obstaculo
function podeMover(x, y){

    let left = Math.floor(x / tileSize)
    let right = Math.floor((x + player.Size - 1) / tileSize)

    let top = Math.floor(y / tileSize)
    let bottom = Math.floor((y + player.Size - 1) / tileSize)

    if(
        map[top][left] > 1 ||
        map[top][right] > 1 ||
        map[bottom][left] > 1 ||
        map[bottom][right] > 1
    ){
        return false
    }

    return true
}

// Função para receber dano do monstro
function takeDamage(monster){

    player.Status.HP -= monster.attack

    if(player.Status.HP <= 0){
        player.Status.HP = 0
    }
}

// Função para detectar colisão com monstro e atacar/receber dano
function collide(monster){

    // Se estiver 
    if(
    player.X < monster.X + monster.Size &&
    player.X + player.Size > monster.X &&
    player.Y < monster.Y + monster.Size &&
    player.Y + player.Size > monster.Y){
        
        attack(monster)
    }
}

function attack(monster){
    monster.Status.HP -= player.Status.Attack
    if(monster.Status.HP <= 0){
        monster.Status.HP = 0
        monster.Status.Alive = false
        removeMonster(monster)
        return
    }
    takeDamage(monster)
}