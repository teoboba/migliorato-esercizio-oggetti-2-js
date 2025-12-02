


let rubrica = {
      ListaContatti: [
          {nome:'Nicola', telefono: 3331111111},
          {nome:'Lorenzo', telefono: 3332222222},
          {nome:'Paola', telefono: 3333333333},
          {nome:'Jenny', telefono: 3334444444}
      ]
      ,
mostraTutti: function(){
    this.ListaContatti.forEach(contatto => {
        console.log(`${contatto.nome}: ${contatto.telefono}`);
        
    })
},

mostraContatto: function(nome){
    let contatto = this.ListaContatti.find(contatto => contatto.nome == nome)
    if(contatto){
        console.log(`contatto trovato - ${contatto.nome}: ${contatto.telefono}`);
    } else{console.log("contatto non trovato");
    }
},

rimuoviAggiungicontatto: function(nome, numero){
    let contatto = this.ListaContatti.find(contatto => contatto.nome == nome)
    let index = this.ListaContatti.indexOf(contatto)
    if(contatto){
        this.ListaContatti.splice(index, 1)
        console.log("contatto eliminato");
        
    }else{ this.ListaContatti.push({nome: nome, telefono: numero})}

    console.log("contatto trovato");
    
},
  
modificaContatto: function(nome, newNumber){
    let contatto = this.ListaContatti.find(contatto => contatto.name == nome)
    if(contatto){
        console.log("contatto modificato");
        contatto.number = newNumber
        
    } else{
        console.log("contatto non trovato");
        
    }
}

    
}

rubrica.mostraContatto("Nicola")
rubrica.rimuoviAggiungicontatto("Luca")
rubrica.mostraTutti();