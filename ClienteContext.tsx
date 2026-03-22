import { createContext, useContext, useState, ReactNode } from 'react';

type Cliente = {
  nome: string;
  endereco: string;
};

type ClienteType = {
  cliente: Cliente;
  setCliente: (c: Cliente) => void;
};

const ClienteContext = createContext({} as ClienteType);

export function ClienteProvider({ children }: { children: ReactNode }) {

  const [cliente,setCliente] = useState({
    nome: '',
    endereco: ''
  });

  return(
    <ClienteContext.Provider value={{cliente,setCliente}}>
      {children}
    </ClienteContext.Provider>
  );
}

export function useCliente(){
  return useContext(ClienteContext);
}