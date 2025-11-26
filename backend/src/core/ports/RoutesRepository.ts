import type { Route } from '../domain/routes'

export interface RoutesRepository {
  findAll(): Promise<Route[]>
  findById(id: number): Promise<Route | null>
  clearBaseline(): Promise<void>
  setBaseline(id: number): Promise<void>
}


