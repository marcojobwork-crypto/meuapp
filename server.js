const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let pedidos = [];


/* ==============================
   LISTAR PEDIDOS
==============================*/
app.get('/pedidos',(req,res)=>{
  res.json(pedidos);
});


/* ==============================
   CRIAR PEDIDO
==============================*/
app.post('/pedido',(req,res)=>{

  const pedido = {
    id: Date.now(),
    itens: req.body.itens,
    total: req.body.total,
    cliente: req.body.cliente,
    endereco: req.body.endereco,
    status:'Recebido'
  };

  pedidos.unshift(pedido);

  // simulação automática (pode remover depois)
  setTimeout(()=> pedido.status='Em preparo',8000);
  setTimeout(()=> pedido.status='Saiu para entrega',15000);
  setTimeout(()=> pedido.status='Entregue',25000);

  res.json({ok:true});
});


/* ==============================
   MUDAR STATUS MANUAL
==============================*/
app.post('/status',(req,res)=>{

  const { id } = req.body;

  const pedido = pedidos.find(p=>p.id === id);

  if(!pedido){
    return res.json({ok:false});
  }

  if(pedido.status === 'Recebido'){
    pedido.status = 'Em preparo';
  }
  else if(pedido.status === 'Em preparo'){
    pedido.status = 'Saiu para entrega';
  }
  else if(pedido.status === 'Saiu para entrega'){
    pedido.status = 'Entregue';
  }

  res.json({ok:true});
});


/* ==============================
   RODAR SERVIDOR
==============================*/
app.listen(3333,()=>{
  console.log('🔥 Backend Delivery rodando na porta 3333');
});