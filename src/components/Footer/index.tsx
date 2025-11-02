import { Layers3, Truck, PackageCheck, ArrowRight } from 'lucide-react'
import Accordion from '../Accordion'

const SOCIAL_LINKS = [
    { label: 'Instagram', position: '0 0' },
    { label: 'TikTok', position: '-44px 0' },
    { label: 'Facebook', position: '-88px 0' }
] as const

const PAYMENT_LOGOS = [
    {
        name: 'Visa',
        src: '/visa-logo.svg',
        bgColor: 'bg-[#1412CB]',
        width: 'w-[50px]',
        height: 'h-[10px]',
        imgWidth: 'w-[30px]',
        hasPadding: true
    },
    {
        name: 'Mastercard',
        src: '/mastercard-logo.svg',
        bgColor: 'bg-[#EFEDE8]',
        width: 'w-[50px]',
        height: 'h-full',
        imgWidth: 'w-full',
        hasPadding: false
    }
] as const

const DELIVERY_LOGOS = [
    { alt: 'Delivery 1', position: '0 0', width: 'w-[50px]' },
    { alt: 'Delivery 2', position: '-56px 0', width: 'w-[50px]' },
    { alt: 'Delivery 3', position: '-112px 0', width: 'w-[52px]' }
] as const

const FEATURE_ITEMS = [
    { icon: Layers3, text: 'Uzziniet pirmie par gaidāmajiem produktiem' },
    { icon: Truck, text: 'Saņem informāciju par īpašiem piedāvājumiem' },
    { icon: PackageCheck, text: 'Maksā par pasūtījumu veikalā vai internetā' }
] as const

const MOBILE_ACCORDION_TITLES = ['Preces', 'sporta veidi', 'KOMANDA', 'palīdzība'] as const

const NAVIGATION_SECTIONS = [
    {
        title: 'Preces',
        links: [
            'Vīriešiem',
            'Sievietēm',
            'Bērniem',
            'Apavi',
            'Sporta formas',
            'Sporta inventārs',
            'Izpārdošana'
        ]
    },
    {
        title: 'sporta veidi',
        links: [
            'Basketbols',
            'Volejbols',
            'Handbols',
            'Futbols',
            'Florbols',
            'Regbijs',
            'Skriešana',
            'Treniņiem'
        ]
    },
    {
        title: 'KOMANDA',
        links: ['Par mums', 'Mūsu veikali', 'Jaunumi', 'Dāvanu kartes', 'Klienta karte', 'Kontakti']
    },
    {
        title: 'palīdzība',
        links: [
            'Izmēru tabula',
            'Biežāk uzdotie jautājumi',
            'Piegāde',
            'Apmaksa',
            'Atgriešana',
            'Garantija'
        ]
    }
] as const

const PRIVACY_LINKS = ['Privātuma politika', 'Lietošanas noteikumi', 'Sīkdatņu politika'] as const

const NewsletterFormMobile = () => {
    return (
        <div className='space-y-4'>
            <h3 className='text-lg font-bold text-white uppercase'>pieraksties jaunumiem</h3>
            <div className='flex rounded border border-[#1BA0BE]'>
                <input
                    type='email'
                    placeholder='Ievadiet e-pastu'
                    className='flex-1 bg-transparent px-3 py-2.5 text-base text-white placeholder:text-white/80'
                />
                <button className='border-l border-[#1BA0BE] px-3 py-2.5'>
                    <ArrowRight className='h-5 w-5 text-white' />
                </button>
            </div>
        </div>
    )
}

const NewsletterFormDesktop = () => {
    return (
        <div className='space-y-4'>
            <h3 className='text-lg font-bold text-white uppercase'>pieraksties jaunumiem</h3>
            <div className='flex w-full rounded border border-[#1BA0BE]'>
                <input
                    type='email'
                    placeholder='Ievadiet e-pastu'
                    className='flex-1 bg-transparent px-3 py-2.5 text-base text-white placeholder:text-white/80'
                />
                <button className='border-l border-[#1BA0BE] px-3 py-2.5 transition-all duration-200 hover:scale-110 hover:bg-white/10 active:scale-100'>
                    <ArrowRight className='h-5 w-5 text-white transition-transform duration-200' />
                </button>
            </div>
        </div>
    )
}

const FeatureItemsMobile = () => {
    return (
        <div className='space-y-8'>
            {FEATURE_ITEMS.map((item, index) => {
                const Icon = item.icon
                return (
                    <div key={index} className='flex items-center gap-3 text-white'>
                        <Icon className='h-5 w-5' />
                        <span className='text-sm'>{item.text}</span>
                    </div>
                )
            })}
        </div>
    )
}

const FeatureItemsDesktop = () => {
    return (
        <div className='space-y-4'>
            {FEATURE_ITEMS.map((item, index) => {
                const Icon = item.icon
                return (
                    <div key={index} className='flex items-center gap-3 text-white'>
                        <Icon className='h-5 w-5' />
                        <span className='text-sm'>{item.text}</span>
                    </div>
                )
            })}
        </div>
    )
}

const SocialLinks = () => {
    return (
        <div className='flex items-center gap-6'>
            {SOCIAL_LINKS.map((link) => (
                <a
                    key={link.label}
                    className='h-5 w-5 cursor-pointer transition-all duration-200 hover:scale-110 hover:opacity-80'
                    aria-label={link.label}
                >
                    <img
                        src='/social-icons.svg'
                        alt={link.label}
                        className='h-full w-full object-cover'
                        style={{ objectPosition: link.position }}
                    />
                </a>
            ))}
        </div>
    )
}

const PaymentLogosMobile = () => {
    return (
        <div className='flex flex-col items-center gap-3'>
            <span className='font-inter text-xs leading-[1.33em] text-black'>Droši maksājumi:</span>
            <div className='flex items-center gap-6'>
                {PAYMENT_LOGOS.map((logo) => (
                    <div
                        key={logo.name}
                        className={`flex ${logo.width} ${logo.hasPadding ? 'h-[28px]' : 'h-[28px]'} items-center justify-center overflow-hidden rounded-[3.5px] ${logo.bgColor} ${logo.hasPadding ? 'pr-px' : ''}`}
                    >
                        <img
                            src={logo.src}
                            alt={logo.name}
                            className={`${logo.height} ${logo.imgWidth} object-contain`}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

const PaymentLogosDesktop = () => {
    return (
        <div className='flex items-center gap-3'>
            <span className='font-inter text-xs leading-[1.33em] text-black'>Droši maksājumi:</span>
            <div className='flex items-center gap-6'>
                {PAYMENT_LOGOS.map((logo) => (
                    <div
                        key={logo.name}
                        className={`flex ${logo.width} ${logo.hasPadding ? 'h-[28px]' : 'h-[28px]'} items-center justify-center overflow-hidden rounded-[3.5px] ${logo.bgColor} ${logo.hasPadding ? 'pr-px' : ''}`}
                    >
                        <img
                            src={logo.src}
                            alt={logo.name}
                            className={`${logo.height} ${logo.imgWidth} object-contain`}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

const DeliveryLogosMobile = () => {
    return (
        <div className='flex flex-col items-center gap-3'>
            <span className='font-inter text-xs leading-[1.33em] text-black'>Piegāde:</span>
            <div className='flex items-center gap-2'>
                {DELIVERY_LOGOS.map((logo) => (
                    <div
                        key={logo.alt}
                        className={`h-[28px] ${logo.width} overflow-hidden rounded-[3.5px]`}
                    >
                        <img
                            src='/delivery-logos.svg'
                            alt={logo.alt}
                            className='h-full w-full object-cover'
                            style={{ objectPosition: logo.position }}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

const DeliveryLogosDesktop = () => {
    return (
        <div className='flex items-center gap-3'>
            <span className='font-inter text-xs leading-[1.33em] text-black'>Piegāde:</span>
            <div className='flex items-center gap-2'>
                {DELIVERY_LOGOS.map((logo) => (
                    <div
                        key={logo.alt}
                        className={`h-[28px] ${logo.width} overflow-hidden rounded-[3.5px]`}
                    >
                        <img
                            src='/delivery-logos.svg'
                            alt={logo.alt}
                            className='h-full w-full object-cover'
                            style={{ objectPosition: logo.position }}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

interface NavigationSectionProps {
    title: string
    links: readonly string[]
}

const NavigationSection = ({ title, links }: NavigationSectionProps) => {
    return (
        <div className='w-full space-y-6'>
            <h4 className='text-lg font-bold text-black uppercase'>{title}</h4>
            <div className='flex flex-col gap-4'>
                {links.map((link, index) => (
                    <a
                        key={index}
                        className={`cursor-pointer text-sm font-semibold text-black ${
                            index === 0 && title === 'Preces'
                                ? 'transition-all duration-200 hover:text-[#0D697E] hover:underline'
                                : ''
                        }`}
                    >
                        {link}
                    </a>
                ))}
            </div>
        </div>
    )
}

const PrivacyLinksMobile = () => {
    return (
        <div className='flex flex-col items-center gap-6 text-xs font-semibold text-black'>
            {PRIVACY_LINKS.map((link) => (
                <a
                    key={link}
                    className='cursor-pointer transition-colors duration-200 hover:text-[#0D697E]'
                >
                    {link}
                </a>
            ))}
        </div>
    )
}

const PrivacyLinksDesktop = () => {
    return (
        <div className='flex items-center gap-8 text-xs font-semibold text-black'>
            {PRIVACY_LINKS.map((link) => (
                <a
                    key={link}
                    className='cursor-pointer transition-colors duration-200 hover:text-[#0D697E]'
                >
                    {link}
                </a>
            ))}
        </div>
    )
}

const Footer = () => {
    return (
        <footer className='mt-8 pt-8 lg:pt-10'>
            {/* Mobile Layout */}
            <div className='lg:hidden'>
                <div className='space-y-8 bg-[#0D697E] px-6 py-8'>
                    <div className='space-y-8'>
                        <NewsletterFormMobile />
                        <FeatureItemsMobile />
                    </div>
                </div>

                <div className='space-y-12 bg-white px-6 py-8'>
                    <div className='space-y-8'>
                        {MOBILE_ACCORDION_TITLES.map((title) => (
                            <Accordion key={title} title={title} defaultOpen={false} />
                        ))}
                    </div>

                    <div className='flex flex-col items-center gap-4'>
                        <SocialLinks />
                        <div className='flex flex-col items-center gap-4'>
                            <PaymentLogosMobile />
                            <DeliveryLogosMobile />
                        </div>
                    </div>
                </div>

                <div className='space-y-6 border-t border-[#EBEBEB] bg-white px-6 py-6'>
                    <div className='flex flex-col items-center gap-6'>
                        <PrivacyLinksMobile />
                        <span className='my-3 text-xs text-black'>© 2025</span>
                    </div>
                </div>
            </div>

            {/* Desktop Layout */}
            <div className='hidden lg:block'>
                <div className='bg-[#0D697E] px-12 py-10'>
                    <div className='mx-auto flex max-w-[1440px] items-center justify-center gap-8'>
                        <div className='flex w-[800px] gap-12'>
                            <div className='flex-1'>
                                <NewsletterFormDesktop />
                            </div>
                            <FeatureItemsDesktop />
                        </div>
                    </div>
                </div>

                <div className='bg-white'>
                    <div className='mx-auto px-16 py-12'>
                        <div className='mb-12 flex gap-20'>
                            {NAVIGATION_SECTIONS.map((section) => (
                                <NavigationSection
                                    key={section.title}
                                    title={section.title}
                                    links={section.links}
                                />
                            ))}
                        </div>

                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-12'>
                                <PaymentLogosDesktop />
                                <DeliveryLogosDesktop />
                            </div>
                            <SocialLinks />
                        </div>
                    </div>
                </div>

                <div className='border-t border-[#EBEBEB] bg-white'>
                    <div className='mx-auto flex items-center justify-between px-16 py-6'>
                        <span className='text-xs text-black'>© 2025</span>
                        <PrivacyLinksDesktop />
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
