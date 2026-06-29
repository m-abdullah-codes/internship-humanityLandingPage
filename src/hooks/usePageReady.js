import { useContext } from 'react'
import { PageReadyContext } from '../context/PageReadyContext'

export function usePageReady() {
  return useContext(PageReadyContext)
}
