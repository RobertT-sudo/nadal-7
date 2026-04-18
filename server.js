const express = require('express');
const bodyparser = require('body-parser');
const app = express();
const brocolidata = require('./data/broccoli.json')
const pumpkindata = require('./data/pumpkin.json');
const nodejs = require('./data/nodejs.json')
app.use(bodyparser.json());

app.get('/',(req, res) =>{
    const randomIndex = Math.floor(Math.random()*pumpkindata.Categories['Pumpkin Drinks'].length)
    console.log(randomIndex);
    const randomdrinkrecipe = pumpkindata.Categories['Pumpkin Drinks'][randomIndex]

    res.status(200).json({randomdrinkrecipe});
});

app.get('/pumpkin',(req,res) =>{
    res.status(200).json({message: 'Got pumpkin?'}); 
});


app.post('/pumpkin',(req,res) =>{
    console.log(req.body);
    
    if(req.body.Username !== 'Admin' ||  req.body.Password !== '123'){
        res.status(200).json({brocolidata});        
    }else {
        res.status(200).json({pumpkindata});
        
    }
});


app.post('/rke143',(req,res) =>{
    console.log(req.body);
    
    if(req.body.name !== 'rke' ||  req.body.code !== '143'){
        res.status(200).json({message: 'Invalid credentials.'});
    }else {
        res.status(200).json({nodejs});
    }
    res.status(200).json({message: 'Welcome'});
});




app.listen(3000,() =>{
    console.log('Server is running on port 3000');
});