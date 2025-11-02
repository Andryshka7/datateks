import { ChevronLeft, ChevronRight } from 'lucide-react'

const PRODUCT_COLORS = ['bg-[#101012]', 'bg-[#D9D9D9]', 'bg-[#4747B1]', 'bg-[#286B16]'] as const

const PRODUCT_TEMPLATE = {
    title: 'Sieviešu sporta crop-tops ',
    manufacturer: 'Mizuno',
    price: '14.00',
    oldPrice: '28.00',
    imageCount: 3
} as const

const PRODUCTS = Array(5).fill(PRODUCT_TEMPLATE)

interface ProductCardProps {
    product: {
        title: string
        manufacturer: string
        price: string
        oldPrice: string
        imageCount: number
    }
    imageHeight: string
    cardWidth: string
    shrink?: boolean
}

const ProductCard = ({ product, imageHeight, cardWidth, shrink = false }: ProductCardProps) => {
    return (
        <div className={`group ${cardWidth} ${shrink ? 'shrink-0' : ''} cursor-pointer space-y-3`}>
            <img
                src='/product-card.svg'
                alt={product.title}
                className={`${imageHeight} w-full rounded object-cover transition-transform duration-300 group-hover:scale-105`}
            />
            <div className='space-y-1'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-1.5'>
                        <div className='flex gap-1.5'>
                            {PRODUCT_COLORS.map((color, i) => (
                                <div key={i} className={`h-3 w-3 rounded-full ${color}`} />
                            ))}
                        </div>
                        <span className='text-xs text-[#666666]'>+3</span>
                    </div>
                </div>
                <div className='space-y-1'>
                    <h3 className='text-sm font-semibold text-black transition-colors duration-200 group-hover:text-[#0D697E]'>
                        {product.title}
                    </h3>
                    <p className='text-xs text-[#666666] transition-colors duration-200 group-hover:text-[#666666]/80'>
                        {product.manufacturer}
                    </p>
                </div>
                <div className='flex items-baseline gap-2'>
                    <span className='text-sm font-semibold text-black'>{product.price} €</span>
                    <span className='text-xs text-[#999999] line-through'>
                        {product.oldPrice} €
                    </span>
                </div>
            </div>
        </div>
    )
}

const RelatedProducts = () => {
    return (
        <>
            {/* Mobile Layout */}
            <div className='space-y-6 overflow-x-hidden px-6 py-6 lg:hidden'>
                <h2 className='text-lg font-bold text-black uppercase'>tev varētu patikt</h2>
                <div className='-mx-6 flex gap-3 overflow-x-auto px-6 pb-4'>
                    {PRODUCTS.map((product, index) => (
                        <ProductCard
                            key={index}
                            product={product}
                            imageHeight='h-[333px]'
                            cardWidth='w-[244px]'
                            shrink
                        />
                    ))}
                </div>
            </div>

            {/* Desktop Layout */}
            <div className='hidden px-10 py-8 lg:block'>
                <div className='mx-auto max-w-[1440px]'>
                    <div className='mb-8 flex items-baseline justify-between'>
                        <h2 className='text-2xl font-bold text-black uppercase'>
                            tev varētu patikt
                        </h2>
                        <div className='flex items-center gap-6'>
                            <button className='rounded-full p-3 transition-all duration-200 hover:scale-110 hover:bg-gray-100 active:scale-100'>
                                <ChevronLeft className='h-6 w-6 transition-transform duration-200' />
                            </button>
                            <button className='rounded-full p-3 transition-all duration-200 hover:scale-110 hover:bg-gray-100 active:scale-100'>
                                <ChevronRight className='h-6 w-6 transition-transform duration-200' />
                            </button>
                        </div>
                    </div>
                    <div className='flex gap-3'>
                        {PRODUCTS.map((product, index) => (
                            <ProductCard
                                key={index}
                                product={product}
                                imageHeight='h-[420px]'
                                cardWidth='w-[320px]'
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default RelatedProducts
