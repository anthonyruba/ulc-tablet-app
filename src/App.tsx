import HomeScreen from './components/home/HomeScreen'
import FlowHeader from './components/flow/FlowHeader'
import AccountStep from './components/flow/AccountStep'
import BloodDrawPrepStep from './components/flow/BloodDrawPrepStep'
import ScheduleStep from './components/flow/ScheduleStep'
import ConfirmStep from './components/flow/ConfirmStep'
import ConfirmationScreen from './components/flow/ConfirmationScreen'
import { useAppointmentFlow } from './state/useAppointmentFlow'
import type { Appointment } from './types'

export default function App() {
  const { state, dispatch } = useAppointmentFlow()

  if (state.screen === 'home') {
    return <HomeScreen onSelect={(appointmentType) => dispatch({ type: 'SELECT_PATH', appointmentType })} />
  }

  if (state.screen === 'account') {
    return (
      <>
        <FlowHeader appointmentType={state.appointmentType} currentStep="account" onBack={() => dispatch({ type: 'BACK' })} />
        <AccountStep onSelectCustomer={(customer) => dispatch({ type: 'SELECT_CUSTOMER', customer })} />
      </>
    )
  }

  if (state.screen === 'prep') {
    return (
      <>
        <FlowHeader appointmentType={state.appointmentType} currentStep="prep" onBack={() => dispatch({ type: 'BACK' })} />
        <BloodDrawPrepStep customer={state.customer} onDone={() => dispatch({ type: 'RESTART' })} />
      </>
    )
  }

  if (state.screen === 'schedule') {
    return (
      <>
        <FlowHeader appointmentType={state.appointmentType} currentStep="schedule" onBack={() => dispatch({ type: 'BACK' })} />
        <ScheduleStep onSelectSlot={(slot) => dispatch({ type: 'SELECT_SLOT', slot })} />
      </>
    )
  }

  if (state.screen === 'confirm') {
    return (
      <>
        <FlowHeader appointmentType={state.appointmentType} currentStep="confirm" onBack={() => dispatch({ type: 'BACK' })} />
        <ConfirmStep
          appointmentType={state.appointmentType}
          customer={state.customer}
          slot={state.slot}
          onConfirm={() => {
            const appointment: Appointment = {
              id: `a-${Date.now()}`,
              type: state.appointmentType,
              customer: state.customer,
              slot: state.slot,
              createdAt: new Date().toISOString(),
            }
            dispatch({ type: 'CONFIRM', appointment })
          }}
        />
      </>
    )
  }

  return <ConfirmationScreen appointment={state.appointment} onDone={() => dispatch({ type: 'RESTART' })} />
}
