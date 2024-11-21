import React, { useContext } from 'react'
import { GlobalVariablecontext } from '../context/GlobalVariableProvider'

export const useGlobalVariable = () => {
  return useContext(GlobalVariablecontext)
}
