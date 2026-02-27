const express = require('express')

const app = exxpress()

app.get('/',(req, res) => {
    res.html("tikkaaa")
    
})
app.listen(3000, () =>{
    console.log("O servidor esta rodando na porta 3000")
})
   






