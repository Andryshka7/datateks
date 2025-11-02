import { Minus, Plus, Ruler, Heart } from 'lucide-react'
import { useState } from 'react'
import Accordion from '../Accordion'

const SIZES = ['xs', 's', 'm', 'l', 'xl', '2xl'] as const

const PRODUCT_INFO = {
    title: 'Bezpiedurkņu krekls vīriešiem GALE',
    code: '#ID8757',
    manufacturer: 'Mizuno',
    price: '25.99',
    oldPrice: '19.99',
    color: 'Melns',
    description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
} as const

const ACCORDION_ITEMS = [
    { title: 'pieejamība veikalos', defaultOpen: false },
    { title: 'Preces apraksts', defaultOpen: true },
    { title: 'apmaksa', defaultOpen: false },
    { title: 'Jautājumi par preci', defaultOpen: false }
] as const

const COLOR_COUNT = 8
const THUMBNAIL_COUNT = 4

const ProductHero = () => {
    const [selectedSize, setSelectedSize] = useState('l')
    const [selectedColor, setSelectedColor] = useState(0)
    const [quantity, setQuantity] = useState(1)

    return (
        <>
            {/* Mobile Layout */}
            <div className='px-6 pt-6 pb-12 md:px-8 md:pt-8 lg:hidden'>
                <div className='space-y-6 md:space-y-8'>
                    <div className='space-y-2'>
                        <h1 className='font-montserrat text-xl leading-[1.25em] font-bold tracking-[-0.01em] text-black uppercase md:text-2xl'>
                            {PRODUCT_INFO.title}
                        </h1>
                        <div className='font-inter flex items-center gap-2 text-sm leading-[1.43em] text-[#666666]'>
                            <span>Produkta kods: {PRODUCT_INFO.code}</span>
                            <div className='h-3 w-px bg-[#EBEBEB]' />
                            <span>Ražotājs: {PRODUCT_INFO.manufacturer}</span>
                        </div>
                    </div>
                    <div className='flex items-baseline gap-2'>
                        <span className='font-montserrat text-xl leading-[1.25em] font-bold tracking-[-0.01em] text-black uppercase md:text-2xl'>
                            {PRODUCT_INFO.price} €
                        </span>
                        <span className='font-inter text-sm leading-[1.43em] text-[#666666] line-through'>
                            {PRODUCT_INFO.oldPrice} €
                        </span>
                    </div>
                </div>

                <div className='mt-6 space-y-6 md:mt-8 md:space-y-8'>
                    <img
                        src='/product-card.svg'
                        alt='Product image'
                        className='h-[342px] w-full cursor-pointer rounded object-cover transition-transform duration-300 hover:scale-[1.02] md:h-[420px]'
                    />

                    <div className='space-y-6 md:space-y-8'>
                        <div className='space-y-3'>
                            <div className='flex flex-col gap-3'>
                                <div className='flex items-center gap-1'>
                                    <span className='font-inter text-sm leading-[1.43em] text-[#666666]'>
                                        Krāsa: {PRODUCT_INFO.color}
                                    </span>
                                </div>
                                <div className='flex flex-wrap gap-2'>
                                    {Array.from({ length: COLOR_COUNT }).map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedColor(i)}
                                            className={`h-[60px] w-[60px] cursor-pointer overflow-hidden rounded transition-all duration-200 hover:scale-110 ${
                                                selectedColor === i
                                                    ? 'ring-2 ring-black'
                                                    : 'hover:ring-2 hover:ring-black/20'
                                            }`}
                                        >
                                            <img
                                                src='/color-swatch.svg'
                                                alt={`Color swatch ${i + 1}`}
                                                className='h-full w-full object-cover'
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className='space-y-3'>
                            <div className='space-y-3'>
                                <div className='flex items-center gap-1'>
                                    <span className='font-inter text-sm leading-[1.43em] text-[#666666]'>
                                        Izmērs: L
                                    </span>
                                </div>
                                <div className='flex flex-wrap gap-2'>
                                    {SIZES.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`font-montserrat rounded px-3 py-2.5 text-center text-sm leading-[1.43em] font-bold tracking-normal uppercase transition-all duration-200 md:px-4 md:py-3 ${
                                                selectedSize === size
                                                    ? 'border-2 border-black text-black'
                                                    : 'border-2 border-[#EBEBEB] text-black hover:border-black/50 hover:bg-gray-50'
                                            } w-[80px]`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <a
                                className='cursor-pointer font-inter group flex items-center gap-1.5 text-sm leading-[1.43em] font-semibold text-black transition-colors duration-200 hover:text-[#0D697E]'
                            >
                                <Ruler className='h-5 w-5 transition-transform duration-200 group-hover:translate-x-1' />
                                <span>Skatīt izmēru tabulu</span>
                            </a>
                        </div>

                        <div className='space-y-3'>
                            <div className='space-y-3'>
                                <span className='font-inter text-sm leading-[1.43em] text-[#666666]'>
                                    Skaits:
                                </span>
                                <div className='flex w-full rounded border border-[#D5D7DA]'>
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className='border-r border-[#D5D7DA] p-3 transition-all duration-200 hover:bg-gray-50 hover:text-[#0D697E]'
                                    >
                                        <Minus className='h-4 w-4' />
                                    </button>
                                    <input
                                        type='text'
                                        value={quantity}
                                        readOnly
                                        className='font-inter w-full px-3 py-2.5 text-center text-base leading-[1.5em] font-medium text-black'
                                    />
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className='border-l border-[#D5D7DA] p-3 transition-all duration-200 hover:bg-gray-50 hover:text-[#0D697E]'
                                    >
                                        <Plus className='h-4 w-4' />
                                    </button>
                                </div>
                            </div>
                            <div className='flex gap-2'>
                                <button className='font-montserrat w-full rounded-full bg-[#0D697E] px-5 py-3 text-sm leading-[1.43em] font-bold text-white uppercase transition-all duration-200 hover:scale-105 hover:bg-[#0a5565] active:scale-100'>
                                    pievienot grozam
                                </button>
                                <button className='rounded-full bg-[#F2F2F2] p-3 transition-all duration-200 hover:scale-110 hover:bg-gray-300 active:scale-100'>
                                    <Heart className='h-5 w-5' />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='mt-6 space-y-4 border-t border-[#EBEBEB] pt-4 md:mt-8'>
                    {ACCORDION_ITEMS.map((item) => (
                        <Accordion
                            key={item.title}
                            title={item.title}
                            defaultOpen={item.defaultOpen}
                        >
                            <p className='font-inter text-base leading-[1.5em] text-[#666666]'>
                                {PRODUCT_INFO.description}
                            </p>
                        </Accordion>
                    ))}
                </div>
            </div>

            {/* Desktop Layout */}
            <div className='hidden lg:block'>
                <div className='px-10 pt-6 pb-14'>
                    <div className='flex gap-10'>
                        <div className='flex shrink-0 gap-3'>
                            <div className='flex flex-col gap-3'>
                                {Array.from({ length: THUMBNAIL_COUNT }).map((_, i) => (
                                    <button
                                        key={i}
                                        className='h-16 w-16 cursor-pointer overflow-hidden rounded transition-all duration-200 hover:scale-105 hover:opacity-80'
                                    >
                                        <img
                                            src='/product-card.svg'
                                            alt={`Thumbnail ${i + 1}`}
                                            className='h-full w-full object-cover'
                                        />
                                    </button>
                                ))}
                            </div>
                            <img
                                src='/product-card.svg'
                                alt='Product image'
                                className='h-[780px] w-[640px] shrink-0 cursor-pointer rounded object-cover transition-transform duration-300 hover:scale-[1.01]'
                            />
                        </div>

                        <div className='min-w-0 flex-1 space-y-10'>
                            <div className='space-y-6'>
                                <div className='space-y-2'>
                                    <h1 className='font-montserrat text-2xl leading-[1.25em] font-bold tracking-[-0.01em] text-black uppercase'>
                                        {PRODUCT_INFO.title}
                                    </h1>
                                    <div className='font-inter flex items-center gap-2 text-sm leading-[1.43em] text-[#666666]'>
                                        <span>Produkta kods: {PRODUCT_INFO.code}</span>
                                        <div className='h-3 w-px bg-[#EBEBEB]' />
                                        <span>Ražotājs: {PRODUCT_INFO.manufacturer}</span>
                                    </div>
                                </div>
                                <div className='flex items-baseline gap-2'>
                                    <span className='font-montserrat text-2xl leading-[1.25em] font-bold tracking-[-0.01em] text-black uppercase'>
                                        {PRODUCT_INFO.price} €
                                    </span>
                                    <span className='font-inter text-sm leading-[1.43em] text-[#666666] line-through'>
                                        {PRODUCT_INFO.oldPrice} €
                                    </span>
                                </div>
                            </div>

                            <div className='space-y-8'>
                                <div className='space-y-3'>
                                    <div className='flex flex-col gap-3'>
                                        <div className='flex items-center gap-1'>
                                            <span className='font-inter text-sm leading-[1.43em] text-[#666666]'>
                                                Krāsa: {PRODUCT_INFO.color}
                                            </span>
                                        </div>
                                        <div className='flex flex-wrap gap-2'>
                                            {Array.from({ length: COLOR_COUNT }).map((_, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setSelectedColor(i)}
                                                    className={`h-[60px] w-[60px] cursor-pointer overflow-hidden rounded transition-all duration-200 hover:scale-110 ${
                                                        selectedColor === i
                                                            ? 'ring-2 ring-black'
                                                            : 'hover:ring-2 hover:ring-black/20'
                                                    }`}
                                                >
                                                    <img
                                                        src='/color-swatch.svg'
                                                        alt={`Color swatch ${i + 1}`}
                                                        className='h-full w-full object-cover'
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className='space-y-3'>
                                    <div className='space-y-3'>
                                        <div className='flex items-center gap-1'>
                                            <span className='font-inter text-sm leading-[1.43em] text-[#666666]'>
                                                Izmērs: L
                                            </span>
                                        </div>
                                        <div className='flex flex-wrap gap-2'>
                                            {SIZES.map((size) => (
                                                <button
                                                    key={size}
                                                    onClick={() => setSelectedSize(size)}
                                                    className={`font-montserrat rounded px-4 py-3 text-center text-sm leading-[1.43em] font-bold tracking-normal uppercase transition-all duration-200 ${
                                                        selectedSize === size
                                                            ? 'border-2 border-black text-black'
                                                            : 'border-2 border-[#EBEBEB] text-black hover:border-black/50 hover:bg-gray-50'
                                                    } w-[80px]`}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                        <a
                                            className='cursor-pointer font-inter group flex items-center gap-1.5 text-sm leading-[1.43em] font-semibold text-black transition-colors duration-200 hover:text-[#0D697E]'
                                        >
                                            <Ruler className='h-5 w-5 transition-transform duration-200 group-hover:translate-x-1' />
                                            <span>Skatīt izmēru tabulu</span>
                                        </a>
                                    </div>
                                </div>

                                <div className='space-y-3'>
                                    <span className='font-inter text-sm leading-[1.43em] text-[#666666]'>
                                        Skaits:
                                    </span>
                                    <div className='flex items-end gap-4'>
                                        <div className='flex rounded border border-[#D5D7DA]'>
                                            <button
                                                onClick={() =>
                                                    setQuantity(Math.max(1, quantity - 1))
                                                }
                                                className='border-r border-[#D5D7DA] p-3 transition-all duration-200 hover:bg-gray-50 hover:text-[#0D697E]'
                                            >
                                                <Minus className='h-4 w-4' />
                                            </button>
                                            <input
                                                type='text'
                                                value={quantity}
                                                readOnly
                                                className='font-inter w-20 px-3 py-2.5 text-center text-base leading-[1.5em] font-medium text-black'
                                            />
                                            <button
                                                onClick={() => setQuantity(quantity + 1)}
                                                className='border-l border-[#D5D7DA] p-3 transition-all duration-200 hover:bg-gray-50 hover:text-[#0D697E]'
                                            >
                                                <Plus className='h-4 w-4' />
                                            </button>
                                        </div>
                                        <div className='flex gap-2'>
                                            <button className='font-montserrat rounded-full bg-[#0D697E] px-5 py-3 text-sm leading-[1.43em] font-bold text-white uppercase transition-all duration-200 hover:scale-105 hover:bg-[#0a5565] active:scale-100'>
                                                pievienot grozam
                                            </button>
                                            <button className='rounded-full bg-[#F2F2F2] p-3 transition-all duration-200 hover:scale-110 hover:bg-gray-300 active:scale-100'>
                                                <Heart className='h-5 w-5' />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className='space-y-4 border-t border-[#EBEBEB] pt-4'>
                                {ACCORDION_ITEMS.map((item) => (
                                    <Accordion
                                        key={item.title}
                                        title={item.title}
                                        defaultOpen={item.defaultOpen}
                                    >
                                        <p className='font-inter max-w-[660px] text-base leading-[1.5em] text-[#666666]'>
                                            {PRODUCT_INFO.description}
                                        </p>
                                    </Accordion>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductHero
