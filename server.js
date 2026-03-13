const port = 3001;
const exp = require("express");
const app = exp();
var name="Asel";
var age=20;

app.listen(port,()=>(
    console.log('server started at port ${port}. \n Enter ctrl+c to stop'),
    console.log(name,age)
));


