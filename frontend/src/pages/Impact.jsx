
import {
  Gauge,
  Layers,
  Leaf,
  PiggyBank,
  Route,
  Users,
} from 'lucide-react'

import { inr } from '../data/menu.js'
import { useApp } from '../AppContext.jsx'
import {
  ErrorState,
  Loading,
  Notice,
  PageHeader,
  Stat,
} from '../components/ui.jsx'

// Existing illustrative assumptions for live batch estimates.
const DELIVERY_FEE = 40
const KM_PER_TRIP = 2.5
const KG_CO2_PER_KM = 0.1

// Business case scenario — illustrative assumptions, not Swiggy data.
const SCENARIO_STUDENTS = 5
const INDIVIDUAL_DELIVERY_FEE = 30
const SHARED_DELIVERY_FEE = 30

export default function Impact() {
  const { batches, loading, error, refresh } = useApp()

  if (loading) return <Loading />
  if (error) return <ErrorState message={error} onRetry={refresh} />

  // Live backend metrics.
  const nb = batches.length
  const people = batches.reduce((s, b) => s + b.current_members, 0)
  const cap = batches.reduce((s, b) => s + b.max_members, 0)

  const density = nb ? people / nb : 0
  const fill = cap ? Math.round((people / cap) * 100) : 0

  // Existing illustrative impact estimates.
  const tripsSaved = Math.max(0, people - nb)
  const savings = tripsSaved * DELIVERY_FEE
  const km = tripsSaved * KM_PER_TRIP
  const co2 = km * KG_CO2_PER_KM

  // Five-student business case calculation.
  const separateDeliveryFees =
    SCENARIO_STUDENTS * INDIVIDUAL_DELIVERY_FEE

  const potentialSavings =
    separateDeliveryFees - SHARED_DELIVERY_FEE

  const savingsPerStudent =
    potentialSavings / SCENARIO_STUDENTS

  return (
    <>
      <PageHeader
        title="Impact"
        subtitle="Explore how hostel group ordering could improve affordability and delivery efficiency."
      />

      <h2>Live batch activity</h2>

      <Notice>
        These metrics are calculated from the current backend batch data.
        The delivery, distance and CO₂ estimates below use simplified
        assumptions and are not actual Swiggy operational results.
      </Notice>

      <div className="stats">
        <Stat icon={Layers} label="Batches" value={nb} />
        <Stat icon={Users} label="Participants" value={people} />
        <Stat
          icon={Gauge}
          label="Order density"
          value={density.toFixed(1)}
          hint="Average members per batch"
        />
        <Stat
          icon={Gauge}
          label="Seat fill rate"
          value={fill + '%'}
          hint={`${people} of ${cap} seats`}
        />
      </div>

      <h2>Illustrative business case</h2>

      <Notice>
        <strong>Scenario assumptions, not actual Swiggy pricing.</strong>
        {' '}This example assumes five students combine their orders
        into one eligible shared checkout.
      </Notice>

      <div className="stats">
        <Stat
          icon={Users}
          label="Students"
          value={SCENARIO_STUDENTS}
          hint="One group order"
        />
        <Stat
          icon={Route}
          label="Separate delivery fees"
          value={inr(separateDeliveryFees)}
          hint={`${SCENARIO_STUDENTS} × ${inr(INDIVIDUAL_DELIVERY_FEE)}`}
        />
        <Stat
          icon={Route}
          label="Shared delivery fee"
          value={inr(SHARED_DELIVERY_FEE)}
          hint="One combined checkout"
        />
        <Stat
          icon={PiggyBank}
          label="Potential total savings"
          value={inr(potentialSavings)}
          hint="Illustrative estimate"
          tone="accent"
        />
      </div>

      <div className="stats">
        <Stat
          icon={PiggyBank}
          label="Potential savings per student"
          value={inr(savingsPerStudent)}
          hint="Equal split across five students"
          tone="accent"
        />
      </div>

      <p>
        <strong>Calculation:</strong>{' '}
        ({SCENARIO_STUDENTS} × {inr(INDIVIDUAL_DELIVERY_FEE)}) −{' '}
        {inr(SHARED_DELIVERY_FEE)} = {inr(potentialSavings)}
      </p>

      <Notice>
        <strong>Important limitations:</strong> This is a potential
        delivery-fee saving, not a guaranteed discount. It assumes
        one eligible combined checkout replaces five separate orders.
        Actual savings depend on checkout eligibility, restaurant,
        delivery pricing, taxes, packaging, platform fees and other
        charges. No real Swiggy checkout or delivery-fee reduction
        is being claimed.
      </Notice>

      <h2>Other estimated impact</h2>

      <div className="stats">
        <Stat
          icon={Route}
          label="Estimated delivery trips avoided"
          value={tripsSaved}
          hint="Participants − batches"
          tone="accent"
        />
        <Stat
          icon={PiggyBank}
          label="Estimated delivery-fee savings"
          value={inr(savings)}
          hint={`Based on ₹${DELIVERY_FEE} per estimated trip`}
          tone="accent"
        />
        <Stat
          icon={Route}
          label="Estimated km avoided"
          value={km.toFixed(1)}
          hint={`${KM_PER_TRIP} km per estimated trip`}
          tone="accent"
        />
        <Stat
          icon={Leaf}
          label="Estimated CO₂ avoided"
          value={co2.toFixed(1) + ' kg'}
          hint={`${KG_CO2_PER_KM} kg per km assumption`}
          tone="accent"
        />
      </div>
    </>
  )
}
