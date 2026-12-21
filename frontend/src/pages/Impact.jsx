import { Gauge, Layers, Leaf, PiggyBank, Route, Users } from 'lucide-react'
import { inr } from '../data/menu.js'
import { useApp } from '../AppContext.jsx'
import { ErrorState, Loading, Notice, PageHeader, Stat } from '../components/ui.jsx'

// Illustrative assumptions (NOT Swiggy data). Edit to experiment.
const DELIVERY_FEE = 40   // ₹ per separate solo delivery
const KM_PER_TRIP = 2.5   // km per delivery trip
const KG_CO2_PER_KM = 0.1 // kg CO2 per km (scooter, rough)

export default function Impact() {
  const { batches, loading, error, refresh } = useApp()
  if (loading) return <Loading />
  if (error) return <ErrorState message={error} onRetry={refresh} />

  const nb = batches.length
  const people = batches.reduce((s, b) => s + b.current_members, 0)
  const cap = batches.reduce((s, b) => s + b.max_members, 0)
  const density = nb ? people / nb : 0
  const fill = cap ? Math.round((people / cap) * 100) : 0
  const tripsSaved = Math.max(0, people - nb)
  const savings = tripsSaved * DELIVERY_FEE
  const km = tripsSaved * KM_PER_TRIP
  const co2 = km * KG_CO2_PER_KM

  return (
    <>
      <PageHeader title="Impact" subtitle="What shared hostel batches could mean, computed from your live batch data." />
      <Notice><strong>Illustrative only.</strong> Savings, distance and CO₂ are demo calculations from simple assumptions (₹{DELIVERY_FEE} fee per solo delivery, {KM_PER_TRIP} km per trip, {KG_CO2_PER_KM} kg CO₂/km). They are not actual Swiggy operational results.</Notice>
      <h2>From your backend</h2>
      <div className="stats">
        <Stat icon={Layers} label="Batches" value={nb} />
        <Stat icon={Users} label="Participants" value={people} />
        <Stat icon={Gauge} label="Order density" value={density.toFixed(1)} hint="avg. members per batch" />
        <Stat icon={Gauge} label="Seat fill rate" value={fill + '%'} hint={`${people} of ${cap} seats`} />
      </div>
      <h2>Estimated (illustrative)</h2>
      <div className="stats">
        <Stat icon={Route} label="Delivery trips avoided" value={tripsSaved} hint="participants − batches" tone="accent" />
        <Stat icon={PiggyBank} label="Estimated delivery-fee savings" value={inr(savings)} hint="demo estimate" tone="accent" />
        <Stat icon={Route} label="Estimated km avoided" value={km.toFixed(1)} hint="demo estimate" tone="accent" />
        <Stat icon={Leaf} label="Estimated CO₂ avoided" value={co2.toFixed(1) + ' kg'} hint="demo estimate" tone="accent" />
      </div>
    </>
  )
}
