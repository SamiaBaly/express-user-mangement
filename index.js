const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());


app.get('/',(req, res)=>{
  res.send('hello from users world')
})

const users=[
  {id:1, name: "john doe", email: 'jhon @gamil.com'},
  {id:2, name: "john doe", email: "jhon @gamil.com"},
  {id:3, name: "john doe", email: "jhon @gamil.com"},
  {id:4, name: "john doe", email: "jhon @gamil.com"},
  {id:5, name: "john doe", email: "jhon @gamil.com"},
];
app.get('/users', (req, res)=>{
  res.send(users)
})


app.post('/users',(req, res)=>{
  console.log('data in the request', req.body);


  const newUser = req.body;
  newUser.id=users.length + 1;
  users.push(newUser)
  res.send({success:true,data:newUser, message:'user added successfull'});
})
app.get('/products', (req, res)=>{
  res.send("products are jumping up")
})
app.listen(port, ()=>{
console.log(`server is running on port ${port}`);
})

