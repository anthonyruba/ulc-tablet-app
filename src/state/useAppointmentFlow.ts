import { useReducer } from 'react'
import type { Appointment, AppointmentType, Customer, TimeSlot } from '../types'

export type FlowState =
  | { screen: 'home' }
  | { screen: 'account'; appointmentType: AppointmentType }
  | { screen: 'prep'; appointmentType: AppointmentType; customer: Customer }
  | { screen: 'schedule'; appointmentType: AppointmentType; customer: Customer }
  | { screen: 'confirm'; appointmentType: AppointmentType; customer: Customer; slot: TimeSlot }
  | { screen: 'success'; appointment: Appointment }

type FlowAction =
  | { type: 'SELECT_PATH'; appointmentType: AppointmentType }
  | { type: 'SELECT_CUSTOMER'; customer: Customer }
  | { type: 'SELECT_SLOT'; slot: TimeSlot }
  | { type: 'CONFIRM'; appointment: Appointment }
  | { type: 'BACK' }
  | { type: 'RESTART' }

const initialState: FlowState = { screen: 'home' }

function reducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'SELECT_PATH':
      return { screen: 'account', appointmentType: action.appointmentType }
    case 'SELECT_CUSTOMER': {
      if (state.screen !== 'account') return state
      if (state.appointmentType === 'blood-draw') {
        return { screen: 'prep', appointmentType: state.appointmentType, customer: action.customer }
      }
      return { screen: 'schedule', appointmentType: state.appointmentType, customer: action.customer }
    }
    case 'SELECT_SLOT':
      if (state.screen !== 'schedule') return state
      return {
        screen: 'confirm',
        appointmentType: state.appointmentType,
        customer: state.customer,
        slot: action.slot,
      }
    case 'CONFIRM':
      return { screen: 'success', appointment: action.appointment }
    case 'BACK':
      if (state.screen === 'account') return { screen: 'home' }
      if (state.screen === 'prep') return { screen: 'account', appointmentType: state.appointmentType }
      if (state.screen === 'schedule') return { screen: 'account', appointmentType: state.appointmentType }
      if (state.screen === 'confirm') {
        return { screen: 'schedule', appointmentType: state.appointmentType, customer: state.customer }
      }
      return state
    case 'RESTART':
      return initialState
    default:
      return state
  }
}

export function useAppointmentFlow() {
  const [state, dispatch] = useReducer(reducer, initialState)
  return { state, dispatch }
}
