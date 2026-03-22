import { Stack } from 'expo-router';
import { CarrinhoProvider } from '../context/CarrinhoContext';

export default function RootLayout() {
  return (
    <CarrinhoProvider>
      <Stack />
    </CarrinhoProvider>
  );
}