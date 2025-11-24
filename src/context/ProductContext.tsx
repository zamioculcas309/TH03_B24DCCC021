import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Product } from '../types'
import { initialProducts } from '../data/initialProducts'

type State = { products: Product[] }
type Action =
  | { type: 'add'; payload: Product }
  | { type: 'update'; payload: Product }
  | { type: 'delete'; payload: number }

const initialState: State = { products: initialProducts }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return { products: [...state.products, action.payload] }
    case 'update':
      return { products: state.products.map(p => p.id === action.payload.id ? action.payload : p) }
    case 'delete':
      return { products: state.products.filter(p => p.id !== action.payload) }
    default:
      return state
  }
}

const ProductContext = createContext<{
  state: State
  dispatch: React.Dispatch<Action>
} | undefined>(undefined)

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  return <ProductContext.Provider value={{ state, dispatch }}>{children}</ProductContext.Provider>
}

export const useProductContext = () => {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProductContext must be used within ProductProvider')
  return ctx
}
