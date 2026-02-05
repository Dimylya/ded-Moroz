const express = require('express');

const app = express();
app.set('view engine', 'ejs')
app.get('/', (request, response) =>{
    response.render('index')
})

//декодирует тело запроса с данными из формы
app.use(express.urlencoded());



app.get('/letter',(req, res)=>{
    res.render('form', {
        error: false
    })
})

app.post('/result', (req,res)=>{
    console.log(req.body)
    let name = req.body.name;
    let age = Number(req.body.age);
    let wish = req.body.wish;
    if((age>4 & age<12) & (wish.length<200)){
        res.render('result',{
            name: name,
            age: age,
            wish: wish,
            error: false
        });
        
    }else{
        
        res.render('form', {
            error: "Не правильно введёные данные"
        });
    }
})

app.listen(3000, ()=>{
    console.log('Сервер запущен! Порт 3000')
})