import type { Item, ItemSummary } from '../types/item'

export async function fetchItems(): Promise<ItemSummary[]> {
  const res = await fetch('/items')
  if (!res.ok) throw new Error('Failed to fetch items')
  return res.json()
}

export async function fetchItem(id: string): Promise<Item> {
  const res = await fetch(`/items/${id}`)
  if (!res.ok) throw new Error('Item not found')
  return res.json()
}

export async function fetchRelated(id: string): Promise<ItemSummary[]> {
  const res = await fetch(`/items/${id}/related`)
  if (!res.ok) throw new Error('Failed to fetch related items')
  return res.json()
}
