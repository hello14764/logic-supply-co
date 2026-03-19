// SS Activewear - Transform to our product format

const SS_BASE_URL = 'https://api.ssactivewear.com/V2'

function getAuthHeader(): string {
  const account = process.env.SS_ACTIVEWEAR_ACCOUNT || ''
  const apiKey = process.env.SS_ACTIVEWEAR_API_KEY || ''
  return `Basic ${btoa(`${account}:${apiKey}`)}`
}

interface SSStyle {
  styleID: number
  partNumber: string
  brandName: string
  styleName: string
  title: string
  description: string
  baseCategory: string
  styleImage: string
}

export async function fetchSSStyles(): Promise<SSStyle[]> {
  if (!process.env.SS_ACTIVEWEAR_API_KEY || !process.env.SS_ACTIVEWEAR_ACCOUNT) {
    console.error('SS Activewear credentials not configured')
    return []
  }

  try {
    console.log('Fetching SS styles...')
    const response = await fetch(`${SS_BASE_URL}/styles`, {
      headers: {
        'Authorization': getAuthHeader(),
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      console.error('SS fetch failed:', response.status)
      return []
    }

    const styles: SSStyle[] = await response.json()
    console.log('Fetched:', styles.length, 'styles')
    return styles
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}

// Transform styles to our product format - ONLY fields that exist
export function transformStyles(styles: SSStyle[]) {
  const categoryMap: Record<string, string> = {
    'Headwear': 'Headwear',
    'T-Shirts': 'T-Shirts',
    'Sweatshirts': 'Sweatshirts',
    'Polos': 'Polos',
    'Bags': 'Bags',
    'Outerwear': 'Outerwear',
    'Accessories': 'Accessories',
    'Workwear': 'Workwear',
    'Infants': 'Accessories',
    'Youth': 'T-Shirts',
    'Ladies': 'T-Shirts',
  }

  return styles.map(style => ({
    name: style.title || style.styleName,
    slug: `${style.styleID}-${style.styleName}`.toLowerCase().replace(/\s+/g, '-'),
    description: style.description?.replace(/<[^>]*>/g, '').substring(0, 500) || '',
    category: categoryMap[style.baseCategory] || 'Accessories',
    base_price: 0,
    image_url: style.styleImage ? `https://cdn.ssactivewear.com/Images/Style/${style.styleImage}` : null,
    style_id: style.styleID.toString(),
    // Removed: vendor_sku, brand - don't exist in DB yet
    source_type: 'vendor_decorated',
    is_active: true,
  }))
}
