import { createContext, useContext } from 'react'
import { db } from '../db/db'
import { Repo } from '../db/repo'

export const repo = new Repo(db)
export const RepoContext = createContext(repo)
export const useRepo = () => useContext(RepoContext)

export const REGION_NAME: Record<string, string> = {
  fundamentals: 'Fundamentals',
  biomechanics: 'Biomechanics',
  learning: 'Learning science',
  offense: 'Offense',
  defense: 'Defense',
  drills: 'Drills and practice design',
  craft: 'Coaching craft',
}

export const REGION_ORDER = ['learning', 'fundamentals', 'biomechanics', 'offense', 'defense', 'drills', 'craft']
