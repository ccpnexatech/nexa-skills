export interface AttentionItem {
  id: string
  title: string
  detail: string
}

export interface Attention {
  /** "{n}" is replaced by how many are left. */
  headline: { many: string; one: string; none: string }
  /** What the person reads when nothing is left. */
  done: string
  action: string
  /** Shown in the notice, after the title of the item. */
  solved: string
  items: AttentionItem[]
}

export function attentionHeadline({ headline }: Attention, left: number): string {
  if (left === 0) return headline.none
  return left === 1 ? headline.one : headline.many.replace('{n}', String(left))
}
