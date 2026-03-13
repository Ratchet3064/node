const port = 3001;
const exp = require("express");
const app = exp();

app.use(exp.json());
app.use(exp.urlencoded({ extended: true }));
app.use(exp.static('public'));

app.get('/',(req,res)=>{
    res.json({message:"Hello"});
})

app.post('/greet', (req, res) => {
    const name = req.body.name;
    res.redirect(`/greet?name=${name}`);
});

app.get('/greet', (req, res) => {
    const name = req.query.name;
    res.send(`<h1>Hello, ${name}!</h1><a href="/">Go Back</a>`);
});

app.listen(port, () => {
    console.log(`server started at port: ${port}. \n Enter Ctrl+c to stop the server`);
    
});

