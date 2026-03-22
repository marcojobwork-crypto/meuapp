import { createContext, useContext, useState, ReactNode } from 'react';

type Produto = {
  id: string;
  nome: string;
  preco: number;
  qtd: number;
};

type Pedido = {
  id: number;
  itens: Produto[];
  total: number;
  status: string;
};

type CarrinhoType = {
  itens: Produto[];
  pedidos: Pedido[];
  adicionar: (item: Omit<Produto,'qtd'>) => void;
  aumentar: (index:number)=>void;
  diminuir: (index:number)=>void;
  finalizar: ()=>void;
};

const CarrinhoContext = createContext({} as CarrinhoType);

export function CarrinhoProvider({ children }: { children: ReactNode }) {

  const [itens,setItens] = useState<Produto[]>([]);
  const [pedidos,setPedidos] = useState<Pedido[]>([]);

  function adicionar(prod: Omit<Produto,'qtd'>){
    setItens(prev=>{
      const index = prev.findIndex(p=>p.id===prod.id);
      if(index>=0){
        const copia=[...prev];
        copia[index].qtd+=1;
        return copia;
      }
      return [...prev,{...prod,qtd:1}];
    });
  }

  function aumentar(index:number){
    setItens(prev=>{
      const copia=[...prev];
      copia[index].qtd+=1;
      return copia;
    });
  }

  function diminuir(index:number){
    setItens(prev=>{
      const copia=[...prev];
      copia[index].qtd-=1;
      return copia.filter(p=>p.qtd>0);
    });
  }

  function atualizarStatus(id:number, status:string){
    setPedidos(prev =>
      prev.map(p => p.id === id ? {...p,status} : p)
    );
  }

  function finalizar(){
    const total = itens.reduce((s,i)=> s + i.preco*i.qtd,0);

    const novoPedido: Pedido = {
      id: Date.now(),
      itens,
      total,
      status:'Recebido'
    };

    setPedidos(prev=>[novoPedido,...prev]);
    setItens([]);

    // simulação automática
    setTimeout(()=> atualizarStatus(novoPedido.id,'Em preparo'),4000);
    setTimeout(()=> atualizarStatus(novoPedido.id,'Saiu para entrega'),8000);
    setTimeout(()=> atualizarStatus(novoPedido.id,'Entregue'),12000);
  }

  return (
    <CarrinhoContext.Provider value={{ itens, pedidos, adicionar, aumentar, diminuir, finalizar }}>
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho(){
  return useContext(CarrinhoContext);
}