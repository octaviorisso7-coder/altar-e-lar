'use client'

import { ShoppingBag, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

// TikTok icon (não existe no lucide-react)
function TikTokIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
      aria-hidden="true"
    >
      <path d="M12.545,2.405c-3.219,0-5.83,2.061-6.623,4.877c0.697,0.078,1.397,0.146,2.099,0.204
        c0.615,0.051,1.223,0.176,1.625,0.376c0.404,0.201,1.515,0.261,1.984,0.261c1.595,0,3.118-0.597,4.252-1.761
        c1.134-1.165,1.769-2.687,1.769-4.392C16.994,4.465,14.688,2.405,12.545,2.405z M10.199,14.146
        c-0.146,1.472-1.397,3.077-3.241,3.223c0.583-0.082,1.145-0.27,1.632-0.578c0.488-0.31,0.887-0.756,1.188-1.323
        c0.304-0.573,0.436-1.219,0.421-1.323c-0.714,0.044-1.351,0.251-1.958,0.638c-0.609,0.387-1.071,0.917-1.353,1.566
        c-0.283,0.649-0.317,1.298-0.317,1.947c0,1.826,1.425,3.25,3.189,3.25c1.074,0,2.087-0.352,2.93-1.031
        c-0.521-1.691-2.167-3.143-3.969-3.204c-0.044-1.758,1.595-3.077,3.506-2.956
        c1.912,0.122,3.42,1.686,3.569,3.573c0.162,2.099-1.826,3.552-3.942,3.456c-0.03,0-0.059,0-0.088,0
        c-1.927-0.108-3.506-1.758-3.552-3.665c-0.045-1.942,1.55-3.451,3.461-3.569
        c0.323-0.019,0.638-0.044,0.946-0.073c0.015,0.015,0.022,0.03,0.037,0.044
        C13.681,11.005,12.545,12.545,12.545,14.52c0,0.776-0.236,1.521-0.708,2.131
        C11.083,15.77,10.344,14.855,10.199,14.146z"/>
    </svg>
  )
}

interface TikTokShopButtonProps {
  productUrl: string
  productName: string
  variant?: 'primary' | 'secondary' | 'compact'
  className?: string
}

const buttonStyles = {
  base: 'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
  primary: 'bg-altar-gold-vibrant text-altar-navy hover:bg-altar-gold-light hover:shadow-gold focus:ring-altar-gold',
  secondary: 'bg-transparent border-2 border-altar-gold text-altar-gold hover:bg-altar-gold hover:text-altar-navy focus:ring-altar-gold',
  ghost: 'text-altar-text-muted hover:text-altar-navy hover:bg-altar-border focus:ring-altar-gold',
  compact: 'text-altar-text-muted hover:text-altar-navy hover:bg-altar-border focus:ring-altar-gold',
}

const sizeStyles = {
  lg: 'px-6 py-3 text-base',
  sm: 'px-3 py-1.5 text-sm',
}

export function TikTokShopButton({ productUrl, productName, variant = 'primary', className = '', size = 'lg' }: TikTokShopButtonProps & { size?: 'lg' | 'sm' }) {
  const baseStyles = cn(
    buttonStyles.base,
    buttonStyles[variant],
    sizeStyles[size],
    className
  )

  const iconMap = {
    primary: <ShoppingBag className="w-5 h-5" aria-hidden="true" />,
    secondary: <TikTokIcon className="w-5 h-5" aria-hidden="true" />,
    compact: <ShoppingBag className="w-4 h-4" aria-hidden="true" />,
  }

  const textMap = {
    primary: 'Comprar no TikTok Shop',
    secondary: 'Ver no TikTok Shop',
    compact: 'Comprar',
  }

  const showExternalLink = variant !== 'compact'

  return (
    <a
      href={productUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(baseStyles, 'w-full justify-center')}
      aria-label={`${textMap[variant]} ${productName}`}
    >
      {iconMap[variant]}
      <span>{textMap[variant]}</span>
      {showExternalLink && <ExternalLink className={cn('w-4 h-4', size === 'sm' && 'w-3.5 h-3.5')} aria-hidden="true" />}
    </a>
  )
}