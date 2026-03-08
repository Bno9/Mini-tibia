let monster_sus = {
    X: 400,
    Y: 200,
    Size: tileSize,

    Status: {
        HP: 20,
        HP_max: 20,
        Attack: 3,
        Alive: true
    }
}

monsters = [monster_sus]

function respawn(){
    for(i = 0; i < monsters.length; i++){
        if(monsters[i].Status.Alive == false){
            drawMonster()
            monsters[i].Status.Alive = true
            monsters[i].Status.HP = monsters[i].Status.HP_max
        }
    }
}

function followPlayer(){
    
}