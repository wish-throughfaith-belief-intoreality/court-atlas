import { createContext, useContext } from 'react'
import { db } from '../db/db'
import { Repo } from '../db/repo'

export const repo = new Repo(db)
export const RepoContext = createContext(repo)
export const useRepo = () => useContext(RepoContext)
