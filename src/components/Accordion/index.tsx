import { Plus } from 'lucide-react'
import { useState } from 'react'

interface Props {
    title: string
    children?: React.ReactNode
    defaultOpen?: boolean
}

const Accordion = ({ title, children, defaultOpen = false }: Props) => {
    const [isOpen, setIsOpen] = useState(defaultOpen)

    return (
        <div className='border-b border-[#EBEBEB] pb-4'>
            {isOpen && children ? (
                <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                        <h3 className='text-sm font-bold text-black uppercase'>{title}</h3>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className='text-black transition-all duration-200 hover:scale-110 hover:text-[#0D697E]'
                        >
                            <Plus className='h-5 w-5 rotate-45 transition-transform duration-200' />
                        </button>
                    </div>
                    <div>{children}</div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className='group flex w-full items-center justify-between transition-colors duration-200 hover:text-[#0D697E]'
                >
                    <h3 className='text-sm font-bold text-black uppercase transition-colors duration-200 group-hover:text-[#0D697E]'>
                        {title}
                    </h3>
                    <Plus className='h-5 w-5 transition-transform duration-200 group-hover:scale-110 group-hover:text-[#0D697E]' />
                </button>
            )}
        </div>
    )
}

export default Accordion
