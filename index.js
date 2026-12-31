let content ={
    name: ["Matheus", "Anderson", "Luna"],
    age: [18,23,19],
    type: ["Mago", "Guerreiro","Ninja", "Monge"],
    enemys: 100,
    xp:0,
}

class hero{
    constructor(name,age,type){
        this.name = name
        this.age = age
        this.type = type
        console.log(`Seu Heroi(na) é ${name}, têm ${age} anos e é do tipo ${type}`)
    }
    atack(type){
        this.type = type
        if(type === "Mago"){
            console.log(`O ${type} atacou usando magia!`)
        }
        else if(type === "Guerreiro"){
            console.log(`O ${type} atacou usando espada!`)
        }
        else if(type === "Ninja"){
            console.log(`O ${type} atacou usando shuriken!`)
        }
        else if(type === "Monge"){
            console.log(`O ${type} atacou usando artes marciais!`)
        }
        else{
            console.log(`O ${type} atacou usando ataque padrão!`)
        }
    }
}

for(let i = 0; i<content.enemys; i++){
    content.xp += 20
}

let heroiUm = new hero(content.name[0], content.age[0], content.type[1])
heroiUm.atack(content.type[1])
console.log(`Durante sua aventura, derrotou ${content.enemys} inimigos e acumulou ${content.xp} de Xp`)