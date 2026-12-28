import type { ComponentType } from 'react'
import { Facebook, Instagram } from 'lucide-react'
import { TikTokIcon, type IconProps } from '../components/SocialIcons'

export interface SocialLink {
  icon: ComponentType<IconProps>
  href: string
  label: string
}

export const socialLinks: SocialLink[] = [
  {
    icon: Facebook,
    href: 'https://www.facebook.com/profile.php?id=61594413912609',
    label: 'Facebook',
  },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/atomize.ai/',
    label: 'Instagram',
  },
  {
    icon: TikTokIcon,
    href: 'https://www.tiktok.com/@atomize.ai',
    label: 'TikTok',
  },
]
