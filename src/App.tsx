import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { MiniBagDrawerOverlay, RegionModalOverlay } from './components/Overlays';
import {
  AccountDrawerOverlay,
  ArPreviewModalOverlay,
  FilmModalOverlay,
  InfoSheetModalOverlay,
  SearchCommandModalOverlay,
  SupportChatOverlay,
  ToastBanner,
  TradeInModalOverlay,
  WishlistDrawerOverlay,
} from './components/InteractiveModals';
import { HomeScreen } from './screens/HomeScreen';
import { CategoryAudioScreen } from './screens/CategoryAudioScreen';
import { ProductHaloOneScreen } from './screens/ProductHaloOneScreen';
import { CompareScreen } from './screens/CompareScreen';
import { BagScreen } from './screens/BagScreen';
import { CheckoutShippingScreen } from './screens/CheckoutShippingScreen';
import { CheckoutPaymentScreen } from './screens/CheckoutPaymentScreen';
import { OrderConfirmedScreen } from './screens/OrderConfirmedScreen';
import { OrderTrackingScreen } from './screens/OrderTrackingScreen';

function AppRoutes() {
  const { route } = useStore();

  return (
    <>
      {route === '/' && <HomeScreen />}
      {route.startsWith('/category/') && <CategoryAudioScreen />}
      {route.startsWith('/product/') && <ProductHaloOneScreen />}
      {route === '/compare' && <CompareScreen />}
      {route === '/bag' && <BagScreen />}
      {route === '/checkout/shipping' && <CheckoutShippingScreen />}
      {route === '/checkout/payment' && <CheckoutPaymentScreen />}
      {route === '/order-confirmed' && <OrderConfirmedScreen />}
      {route === '/track-order' && <OrderTrackingScreen />}

      <RegionModalOverlay />
      <MiniBagDrawerOverlay />
      <SearchCommandModalOverlay />
      <WishlistDrawerOverlay />
      <AccountDrawerOverlay />
      <FilmModalOverlay />
      <TradeInModalOverlay />
      <ArPreviewModalOverlay />
      <SupportChatOverlay />
      <InfoSheetModalOverlay />
      <ToastBanner />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRoutes />
    </StoreProvider>
  );
}
