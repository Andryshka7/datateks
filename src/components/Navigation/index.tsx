import { Search, Globe, User, Heart, ShoppingBag } from 'lucide-react'

const DESKTOP_MENU_LINKS = [
    'Mūsu veikali',
    'Jaunumi',
    'Dāvanu kartes',
    'Kontakti',
    'Palīdzība'
] as const

const ACTION_BUTTONS = [
    { icon: Globe, label: 'LV', hasText: true },
    { icon: User, label: 'User', hasText: false },
    { icon: Heart, label: 'Heart', hasText: false },
    { icon: ShoppingBag, label: 'ShoppingBag', hasText: false }
] as const

const CATEGORY_LINKS = [
    { label: 'Vīriešiem', highlight: false },
    { label: 'Sievietēm', highlight: false },
    { label: 'Bērniem', highlight: false },
    { label: 'Sporta formas', highlight: false },
    { label: 'Sporta inventārs', highlight: false },
    { label: 'Izpārdošana', highlight: true }
] as const

const Navigation = () => {
    return (
        <nav className='bg-[#0D697E]'>
            {/* Mobile Navigation */}
            <div className='border-b border-[#EBEBEB] bg-[#0D697E] lg:hidden'>
                <div className='flex items-center justify-between px-6 py-3'>
                    <a href='/' className='flex h-9 w-[87px] items-center'>
                        <img src='/logo.svg' alt='Logo' className='h-9 w-[87px] object-contain' />
                    </a>
                    <div className='flex items-center gap-6'>
                        {ACTION_BUTTONS.map((button, index) => {
                            const Icon = button.icon
                            return (
                                <button
                                    key={index}
                                    className={`${button.hasText ? 'flex items-center gap-2 text-sm font-semibold' : ''} text-white transition-all duration-200 hover:scale-110 hover:opacity-80`}
                                >
                                    <Icon className='h-5 w-5' />
                                    {button.hasText && <span>{button.label}</span>}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Desktop Navigation */}
            <div className='hidden bg-[#0D697E] lg:block'>
                <div className='bg-[#0D697E]'>
                    <div className='mx-auto max-w-[1440px] px-10 py-3'>
                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-10'>
                                <a href='/' className='flex h-9 w-[87px] items-center'>
                                    <img
                                        src='/logo.svg'
                                        alt='Logo'
                                        className='h-9 w-[87px] object-contain'
                                    />
                                </a>
                                <div className='flex items-center gap-8'>
                                    {DESKTOP_MENU_LINKS.map((link) => (
                                        <a
                                            key={link}
                                            className='cursor-pointer text-sm font-semibold text-white transition-all duration-200 hover:underline hover:opacity-80'
                                        >
                                            {link}
                                        </a>
                                    ))}
                                </div>
                            </div>
                            <div className='flex items-center gap-6'>
                                <div className='flex w-44 cursor-pointer items-center gap-2 rounded-full bg-white/15 px-3 py-2 transition-all duration-200 hover:bg-white/25'>
                                    <Search className='h-5 w-5 text-white' />
                                    <span className='text-sm font-semibold text-white'>Meklēt</span>
                                </div>
                                {ACTION_BUTTONS.map((button, index) => {
                                    const Icon = button.icon
                                    return (
                                        <button
                                            key={index}
                                            className={`${button.hasText ? 'flex items-center gap-2 text-sm font-semibold' : ''} text-white transition-all duration-200 hover:scale-110 hover:opacity-80`}
                                        >
                                            <Icon className='h-5 w-5' />
                                            {button.hasText && <span>{button.label}</span>}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
                <div className='border-b border-[#EBEBEB] bg-white'>
                    <div className='mx-auto max-w-[1440px] px-10'>
                        <div className='flex items-center justify-center gap-0'>
                            {CATEGORY_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    className={`cursor-pointer px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                                        link.highlight
                                            ? 'bg-[#FF2563] text-white'
                                            : 'text-black hover:bg-gray-50 hover:text-[#0D697E]'
                                    }`}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navigation
