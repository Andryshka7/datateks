import { Home, ChevronRight } from 'lucide-react'

const Breadcrumbs = () => {
    return (
        <div className='hidden pt-10 lg:block'>
            <div className='px-10'>
                <div className='flex items-center gap-2'>
                    <Home className='h-5 w-5 text-[#999999]' />
                    <ChevronRight className='h-4 w-4 text-[#999999]' />
                    <a className='font-inter cursor-pointer text-sm leading-[1.43em] font-semibold text-[#999999] transition-colors duration-200 hover:text-black'>
                        Vīriešiem
                    </a>
                    <ChevronRight className='h-4 w-4 text-[#999999]' />
                    <a className='font-inter cursor-pointer text-sm leading-[1.43em] font-semibold text-[#999999] transition-colors duration-200 hover:text-black'>
                        T-krekli un krekli
                    </a>
                    <ChevronRight className='h-4 w-4 text-[#999999]' />
                    <span className='font-inter text-sm leading-[1.43em] font-semibold text-black'>
                        Bezpiedurkņu krekls vīriešiem GALE
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Breadcrumbs
