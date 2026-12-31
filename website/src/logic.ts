export function tier(hourly: number, fine: number, rep: number, peak: number) {
  const loss = hourly * peak
  return loss >= 100000 || fine === 3 ? 0 : loss >= 10000 || fine === 2 || rep === 5 ? 1 : loss >= 1000 || fine === 1 || rep >= 3 ? 2 : loss >= 100 || rep === 2 ? 3 : 4
}
export const targets = [['minutes', 'near zero', '100%'], ['under 4h', 'under 15 min', '70%'], ['4 to 24h', '1 to 4h', '40%'], ['24 to 72h', '24h', '20%'], ['over a week', 'weekly', 'none']]
