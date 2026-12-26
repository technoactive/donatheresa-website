// Which festive promotion (banner + popup) should be showing right now.
// Christmas Carte runs first; once it ends, New Year's Eve takes over until
// midnight on 31 December. From 1 January nothing festive is shown.

import { christmasMenuDetails } from "./christmas-menu-data"
import { newYearMenu } from "./festive-menus-data"

export type FestivePhase = "christmas" | "new-year" | null

export function getFestivePhase(now: Date = new Date()): FestivePhase {
  if (now <= christmasMenuDetails.showUntil) return "christmas"
  if (now <= newYearMenu.showUntil) return "new-year"
  return null
}

/** "5 days left", "Tomorrow night", "Tonight" — for the New Year's Eve countdown */
export function newYearCountdown(now: Date = new Date()): string {
  const eve = new Date(newYearMenu.dateISO + "T00:00:00")
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const days = Math.round((eve.getTime() - startOfToday.getTime()) / 86400000)
  if (days <= 0) return "Tonight — last tables"
  if (days === 1) return "Tomorrow night"
  return `${days} days to go`
}
