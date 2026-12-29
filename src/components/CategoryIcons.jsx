// Minimalist stroke SVG icons inspired by the Kede fresh grocery design system.
export function StoreLogoIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l2-5h14l2 5" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 11v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
      <path d="M9.5 20v-5h5v5" />
    </svg>
  )
}

export function CategoryIcon({ category, size = 24 }) {
  const key = (category || '').toLowerCase()
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (key === 'all') {
    return (
      <svg {...props}>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    )
  }
  if (key.includes('produce') || key.includes('fruit') || key.includes('veg')) {
    return (
      <svg {...props}>
        <path d="M12 6c1.5-2.5 4.5-3 6-2-0.5 2.5-2.5 4-5 4" />
        <circle cx="9.5" cy="11" r="2.2" />
        <circle cx="14.5" cy="11" r="2.2" />
        <circle cx="12" cy="15.2" r="2.2" />
        <circle cx="7.8" cy="15.2" r="2" />
        <circle cx="16.2" cy="15.2" r="2" />
        <circle cx="12" cy="19.2" r="1.9" />
      </svg>
    )
  }
  if (key.includes('dairy') || key.includes('milk')) {
    return (
      <svg {...props}>
        <path d="M9 3h6" />
        <path d="M10 3v3l-3 4v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9l-3-4V3" />
        <path d="M7 14c2.5-1.2 7.5 1.2 10 0" />
      </svg>
    )
  }
  if (key.includes('bakery') || key.includes('bread')) {
    return (
      <svg {...props}>
        <path d="M4 11c0-3 3.6-5 8-5s8 2 8 5c0 1.4-0.8 2.4-2 2.9V18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-4.1C4.8 13.4 4 12.4 4 11z" />
        <path d="M9.5 9.5l1.5 2" />
        <path d="M13 9.5l1.5 2" />
      </svg>
    )
  }
  if (key.includes('staple') || key.includes('grain') || key.includes('rice') || key.includes('oat')) {
    return (
      <svg {...props}>
        <path d="M12 21V5" />
        <path d="M12 7c-2.5 0-4 1.5-4 3 2.5 0 4-1.5 4-3z" />
        <path d="M12 7c2.5 0 4 1.5 4 3-2.5 0-4-1.5-4-3z" />
        <path d="M12 12c-2.5 0-4 1.5-4 3 2.5 0 4-1.5 4-3z" />
        <path d="M12 12c2.5 0 4 1.5 4 3-2.5 0-4-1.5-4-3z" />
      </svg>
    )
  }
  if (key.includes('snack')) {
    return (
      <svg {...props}>
        <path d="M6 3h12l-1.5 18h-9L6 3z" />
        <path d="M6.5 8h11" />
        <circle cx="12" cy="13.5" r="2.2" />
      </svg>
    )
  }
  if (key.includes('bev') || key.includes('drink') || key.includes('tea') || key.includes('coffee')) {
    return (
      <svg {...props}>
        <path d="M5 8h11v6a5.5 5.5 0 0 1-11 0V8z" />
        <path d="M16 10h2a2 2 0 0 1 0 4h-2" />
        <path d="M8 3v2M11 3v2M14 3v2" />
      </svg>
    )
  }
  if (key.includes('house') || key.includes('clean')) {
    return (
      <svg {...props}>
        <path d="M10 3h4v4h-4z" />
        <path d="M8 10l2-3h4l2 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9z" />
        <path d="M8 14h8" />
      </svg>
    )
  }
  if (key.includes('personal') || key.includes('care')) {
    return (
      <svg {...props}>
        <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
        <path d="M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8L18 16z" />
      </svg>
    )
  }
  if (key.includes('accessor') || key.includes('bag')) {
    return (
      <svg {...props}>
        <path d="M6 8h12l1 12H5L6 8z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
    )
  }
  return (
    <svg {...props}>
      <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
      <path d="M3 8l9 5 9-5" />
      <path d="M12 13v8" />
    </svg>
  )
}

export function NavSvgIcon({ route, size = 18 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }
  switch (route) {
    case '/':
      return <svg {...props}><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z" /></svg>
    case '/customers':
      return <svg {...props}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 11.5a3 3 0 1 0 0-6" /><path d="M18.5 14a5 5 0 0 1 3 5.5" /></svg>
    case '/products':
      return <svg {...props}><rect x="3" y="3" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" /></svg>
    case '/billing':
      return <svg {...props}><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2.5 3.5H5l2.4 11a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 7H6" /></svg>
    case '/bills':
      return <svg {...props}><path d="M6 3h9l4 4v14l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21V4a1 1 0 0 1 1-1z" /><path d="M9 9h6M9 13h6M9 17h4" /></svg>
    case '/reports':
      return <svg {...props}><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M21 20H3" /></svg>
    case '/settings':
      return <svg {...props}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
    default:
      return null
  }
}

export function categoryTint(category) {
  const key = (category || '').toLowerCase()
  if (key.includes('produce') || key.includes('fruit') || key.includes('veg')) return { bg: '#EBF8E1', fg: '#449E0F' }
  if (key.includes('dairy')) return { bg: '#E8F3FF', fg: '#2563EB' }
  if (key.includes('bakery')) return { bg: '#FFF4E5', fg: '#D97706' }
  if (key.includes('staple')) return { bg: '#F7F1E3', fg: '#B45309' }
  if (key.includes('snack')) return { bg: '#FFEBF1', fg: '#E11D60' }
  if (key.includes('bev')) return { bg: '#E6F9F5', fg: '#0F766E' }
  if (key.includes('house')) return { bg: '#F1EEFF', fg: '#6D28D9' }
  if (key.includes('personal')) return { bg: '#FCECF6', fg: '#BE185D' }
  if (key.includes('accessor')) return { bg: '#EEF2F6', fg: '#475569' }
  return { bg: '#EBF8E1', fg: '#449E0F' }
}
