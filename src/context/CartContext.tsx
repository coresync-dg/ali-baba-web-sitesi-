import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export interface CartEntry {
  key: string
  itemId: string
  name: string
  portionLabel: string
  unitPrice: number
  image: string
  quantity: number
}

interface CartContextValue {
  items: CartEntry[]
  isDrawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
  addItem: (entry: Omit<CartEntry, 'key' | 'quantity'>) => void
  updateQuantity: (key: string, delta: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
  totalCount: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([])
  const [isDrawerOpen, setDrawerOpen] = useState(false)

  const addItem = (entry: Omit<CartEntry, 'key' | 'quantity'>) => {
    const key = `${entry.itemId}__${entry.portionLabel}`
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i,
        )
      }
      return [...prev, { ...entry, key, quantity: 1 }]
    })
  }

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + delta } : i,
        )
        .filter((i) => i.quantity > 0),
    )
  }

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }

  const clearCart = () => setItems([])

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items],
  )
  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    [items],
  )

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        setDrawerOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
