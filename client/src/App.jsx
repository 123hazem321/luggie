import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Dashboard from './Dashboard'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useAuth, AuthProvider } from './Auth';
import PrivateRoute from './privateRoute';
import Login from './Login'
import Cart from './Cart'
import Search from './Search'
import { Navigate } from 'react-router-dom';
import { ProdProvider } from './productsContext';
import { CartProvider } from './cartContext';
import ProductDetails from './ProdctDetails'
import Orders from './Orders'
import { OrdersProvider } from './ordersContext'
import SignUp from './SignUp'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10,    // 10 minutes
      retry: 1,                 // retry once
    },
    mutations: {
      onError: (error) => {
        console.error(`Global Mutation Error: ${error.message}`);
      },
    },
  },
});

function App() {
  const [count, setCount] = useState(0)

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Navigate to="/dashboard" replace />} />
            <Route path='/dashboard' element={<PrivateRoute><Dashboard /></PrivateRoute>}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/sign-up' element={<SignUp />}></Route>
            <Route path='/cart' element={<CartProvider><PrivateRoute><Cart /></PrivateRoute></CartProvider>}></Route>
            <Route path='/search' element={<ProdProvider><PrivateRoute><Search /></PrivateRoute></ProdProvider>}></Route>
            <Route path='/product/:id' element={<PrivateRoute><ProductDetails /></PrivateRoute>}></Route>
            <Route path='/orders' element={<OrdersProvider><PrivateRoute><Orders /></PrivateRoute></OrdersProvider>}></Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App
