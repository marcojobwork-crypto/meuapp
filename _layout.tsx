import { Tabs } from 'expo-router';

export default function LayoutTabs() {
  return (
    <Tabs>

      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="cardapio" options={{ title: 'Cardápio' }} />
      <Tabs.Screen name="carrinho" options={{ title: 'Carrinho' }} />
      <Tabs.Screen name="historico" options={{ title: 'Pedidos' }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />

    </Tabs>
  );
}